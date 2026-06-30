package com.taskmanager.service;

import com.taskmanager.dto.ProjectRequest;
import com.taskmanager.dto.ProjectResponse;
import com.taskmanager.entity.Project;
import com.taskmanager.entity.User;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.ProjectRepository;
import com.taskmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    private User currentUser(Authentication auth) {
        return userRepository.findByUsername(auth.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    public List<ProjectResponse> getAll(Authentication auth) {
        User user = currentUser(auth);
        return projectRepository.findByOwner(user).stream()
                .map(this::toResponse)
                .toList();
    }

    public ProjectResponse getOne(Long id, Authentication auth) {
        Project project = findOwned(id, auth);
        return toResponse(project);
    }

    public ProjectResponse create(ProjectRequest request, Authentication auth) {
        User user = currentUser(auth);
        Project project = Project.builder()
                .name(request.getName())
                .description(request.getDescription())
                .owner(user)
                .build();
        return toResponse(projectRepository.save(project));
    }

    public ProjectResponse update(Long id, ProjectRequest request, Authentication auth) {
        Project project = findOwned(id, auth);
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        return toResponse(projectRepository.save(project));
    }

    public void delete(Long id, Authentication auth) {
        Project project = findOwned(id, auth);
        projectRepository.delete(project);
    }

    private Project findOwned(Long id, Authentication auth) {
        User user = currentUser(auth);
        return projectRepository.findByIdAndOwner(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found: " + id));
    }

    private ProjectResponse toResponse(Project project) {
        return ProjectResponse.builder()
                .id(project.getId())
                .name(project.getName())
                .description(project.getDescription())
                .createdAt(project.getCreatedAt())
                .taskCount(project.getTasks() == null ? 0 : project.getTasks().size())
                .build();
    }

    // Package-private helper used by TaskService to verify ownership
    Project getOwnedEntity(Long id, Authentication auth) {
        return findOwned(id, auth);
    }
}
