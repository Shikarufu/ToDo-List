package com.project.todoList.controller;

import com.project.todoList.entity.task;
import com.project.todoList.repository.taskRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/task")
@CrossOrigin("*")
public class taskController {
    @Autowired
    taskRepository taskRepository;

    @GetMapping("/allTasks")
    public ResponseEntity<?> getAllTasks(){
        List<task> tsk=taskRepository.findAllByOrderByIdAsc();

        if(tsk.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","No data found"));
        }

        return ResponseEntity.ok(tsk);
    }
    @GetMapping("{id}")
    public ResponseEntity<?> getTask(@PathVariable Long id){
        Optional<task> tsk=taskRepository.findById(id);

        if(tsk.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","No task found with this id: "+id));
        }

        return  ResponseEntity.ok(tsk.get());
    }

    @PostMapping("/createTask")
    public ResponseEntity<?> createTask(@RequestBody task t){
        if(t.getTodo() == null || t.getTodo().isBlank()){
            return  ResponseEntity.badRequest().body(Map.of("msg","Please enter your task!"));
        }

        if(taskRepository.existsBytodoIgnoreCase(t.getTodo().trim())){
            return ResponseEntity.badRequest().body(Map.of("msg","task already existed"));
        }

        taskRepository.save(t);

        return ResponseEntity.ok().body(Map.of("msg","task added"));
    }

    @PutMapping("{id}")
    public ResponseEntity<?> updateTask(@PathVariable Long id,@RequestBody task t){
        Optional<task> tsk=taskRepository.findById(id);
        if(tsk.isEmpty()){
            return ResponseEntity.badRequest().body(Map.of("msg","Id not found, Can not update!"));
        }

        task thisIsObj=tsk.get();
        if(t.getTodo() != null && !t.getTodo().isBlank()){
            thisIsObj.setTodo(t.getTodo().trim());
        }

        taskRepository.save(thisIsObj);

        return ResponseEntity.ok().body(Map.of("msg","Id: "+id+" has updated successfull!"));
    }

    @DeleteMapping("{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id){
        Optional<task> tsk=taskRepository.findById(id);

        if(tsk.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("msg","Id not found Can not delete"));
        }

        taskRepository.deleteById(id);
        return  ResponseEntity.ok().body(Map.of("msg","Id: "+id+" has deleted successfull!"));
    }
}
