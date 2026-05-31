
package com.expense.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.expense.entity.Expense;
import com.expense.repository.ExpenseRepository;

@RestController
@RequestMapping("/expense")
@CrossOrigin("*")
public class ExpenseController {

    @Autowired
    private ExpenseRepository expenseRepository;

    // Save expense
    @PostMapping
    public Expense saveExpense(
            @RequestBody Expense expense) {

        return expenseRepository
                .save(expense);
    }

    // Get all expenses
    @GetMapping
    public List<Expense> getAllExpenses() {

        return expenseRepository
                .findAll();
    }

    // Get expense by ID
    @GetMapping("/{id}")
    public Optional<Expense> getExpenseById(
            @PathVariable Long id) {

        return expenseRepository
                .findById(id);
    }

    // Update expense
    @PutMapping("/{id}")
    public Expense updateExpense(
            @PathVariable Long id,
            @RequestBody Expense expenseDetails) {

        Expense expense =
                expenseRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Expense not found"
                                ));

        expense.setTitle(
                expenseDetails.getTitle());

        expense.setAmount(
                expenseDetails.getAmount());

        expense.setCategory(
                expenseDetails.getCategory());

        expense.setDate(
                expenseDetails.getDate());

        expense.setUserEmail(
                expenseDetails.getUserEmail());

        expense.setStatus(
                expenseDetails.getStatus());

        expense.setRequestType(
                expenseDetails.getRequestType());

        return expenseRepository
                .save(expense);
    }

    // Admin approve / reject
    @PutMapping("/status/{id}")
    public String updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        Expense expense =
                expenseRepository
                        .findById(id)
                        .orElseThrow();

        // DELETE approval
        if ("DELETE".equals(
                expense.getRequestType())
                &&
                "APPROVED".equals(
                        status)) {

            expenseRepository
                    .deleteById(id);

            return
                    "Expense Deleted";
        }

        // Normal approval
        expense.setStatus(
                status);

        expenseRepository
                .save(expense);

        return
                "Status Updated";
    }

    // Delete expense
    @DeleteMapping("/{id}")
    public String deleteExpense(
            @PathVariable Long id) {

        expenseRepository
                .deleteById(id);

        return
                "Expense deleted successfully";
    }
}

