package com.taskmanager.controller;

import com.taskmanager.dto.TaskRequest;
import com.taskmanager.dto.TaskResponse;
import com.taskmanager.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects/{projectId}/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAll(@PathVariable Long projectId, Authentication auth) {
        return ResponseEntity.ok(taskService.getAllForProject(projectId, auth));
    }

    @PostMapping
    public ResponseEntity<TaskResponse> create(@PathVariable Long projectId,
                                                @Valid @RequestBody TaskRequest request,
                                                Authentication auth) {
        return ResponseEntity.ok(taskService.create(projectId, request, auth));
    }

    @PutMapping("/{taskId}")
    public ResponseEntity<TaskResponse> update(@PathVariable Long projectId,
                                                @PathVariable Long taskId,
                                                @Valid @RequestBody TaskRequest request,
                                                Authentication auth) {
        return ResponseEntity.ok(taskService.update(projectId, taskId, request, auth));
    }

    @DeleteMapping("/{taskId}")
    public ResponseEntity<Void> delete(@PathVariable Long projectId,
                                        @PathVariable Long taskId,
                                        Authentication auth) {
        taskService.delete(projectId, taskId, auth);
        return ResponseEntity.noContent().build();
    }
}
