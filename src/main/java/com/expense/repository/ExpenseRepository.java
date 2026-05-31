
package com.expense.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import com.expense.entity.Expense;

@Transactional
public interface ExpenseRepository
        extends JpaRepository<Expense, Long> {

    void deleteByUserEmail(
            String userEmail
    );

    List<Expense> findByUserEmail(
            String userEmail
    );
}

