package com.project.todoList.repository;

import com.project.todoList.entity.task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface taskRepository extends JpaRepository<task,Long> {
    boolean existsBytodoIgnoreCase(String trim);
    List<task> findAllByOrderByIdAsc();
}
