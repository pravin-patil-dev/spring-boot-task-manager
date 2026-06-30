package com.taskmanager.service;

import com.taskmanager.dto.TaskRequest;
import com.taskmanager.dto.TaskResponse;
import com.taskmanager.entity.Project;
import com.taskmanager.entity.Task;
import com.taskmanager.entity.TaskStatus;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final ProjectService projectService;

    public List<TaskResponse> getAllForProject(Long projectId, Authentication auth) {
        Project project = projectService.getOwnedEntity(projectId, auth);
        return taskRepository.findByProject(project).stream()
                .map(this::toResponse)
                .toList();
    }

    public TaskResponse create(Long projectId, TaskRequest request, Authentication auth) {
        Project project = projectService.getOwnedEntity(projectId, auth);
        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus() == null ? TaskStatus.TODO : request.getStatus())
                .dueDate(request.getDueDate())
                .project(project)
                .build();
        return toResponse(taskRepository.save(task));
    }

    public TaskResponse update(Long projectId, Long taskId, TaskRequest request, Authentication auth) {
        Project project = projectService.getOwnedEntity(projectId, auth);
        Task task = taskRepository.findByIdAndProject(taskId, project)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found: " + taskId));

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }
        task.setDueDate(request.getDueDate());

        return toResponse(taskRepository.save(task));
    }

    public void delete(Long projectId, Long taskId, Authentication auth) {
        Project project = projectService.getOwnedEntity(projectId, auth);
        Task task = taskRepository.findByIdAndProject(taskId, project)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found: " + taskId));
        taskRepository.delete(task);
    }

    private TaskResponse toResponse(Task task) {
        return TaskResponse.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .status(task.getStatus())
                .dueDate(task.getDueDate())
                .createdAt(task.getCreatedAt())
                .projectId(task.getProject().getId())
                .build();
    }
}
