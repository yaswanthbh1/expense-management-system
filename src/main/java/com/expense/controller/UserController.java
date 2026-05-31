package com.expense.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.expense.entity.User;
import com.expense.repository.ExpenseRepository;
import com.expense.repository.UserRepository;

@RestController
@RequestMapping("/user")
@CrossOrigin("*")
public class UserController {
	

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ExpenseRepository
            expenseRepository;

   
    		@GetMapping("/all")
    		public List<User> getAllUsers() {
    		    return userRepository.findAll();
    		}
    	
    		
    		
    	
    		
    		@DeleteMapping("/{id}")
    		public String deleteUser( @PathVariable Long id) 
    		{ User user = userRepository .findById(id) .orElse(null); 
    		if (user == null) { return "User Not Found"; } 
    		// Debug check
    		System.out.println( user.getEmail() ); // Delete related 
    		 expenseRepository .deleteByUserEmail( user.getEmail() ); // Delete user
    		 userRepository.delete(user); return "User Deleted Successfully"; }
    		

    		



    
    // Register
    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userRepository.save(user);
    }
    
    
    
  
    // Login
    @PostMapping("/login")
    public String loginUser(@RequestBody User user) {

        User existingUser =
                userRepository.findByEmail(user.getEmail());

        if (existingUser != null &&
            existingUser.getPassword()
                .equals(user.getPassword())) {

            return "Login Successful";
        }

        return "Invalid Email or Password";
    }
}