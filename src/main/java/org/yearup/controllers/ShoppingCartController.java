package org.yearup.controllers;

import io.swagger.v3.oas.annotations.parameters.RequestBody;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.yearup.models.CartItem;
import org.yearup.models.ShoppingCart;
import org.yearup.models.ShoppingCartItem;
import org.yearup.models.User;
import org.yearup.repository.ShoppingCartRepository;
import org.yearup.service.ProductService;
import org.yearup.service.ShoppingCartService;
import org.yearup.service.UserService;

import java.security.Principal;

@RestController
@RequestMapping("/cart")
@PreAuthorize("isAuthenticated()") // only logged in users should have access to these actions
@CrossOrigin
public class ShoppingCartController {
    private final ShoppingCartRepository shoppingCartRepository;
    // a shopping cart controller depends on the service layer
    private ShoppingCartService shoppingCartService;
    private UserService userService;

    @Autowired
        // constructor injection to create bean and supplies object dependencies
    ShoppingCartController(ShoppingCartService shoppingCartService, UserService userService, ShoppingCartRepository shoppingCartRepository) {
        this.shoppingCartService = shoppingCartService;
        this.userService = userService;
        this.shoppingCartRepository = shoppingCartRepository;
    }


    // each method in this controller requires a Principal object as a parameter
    @GetMapping
    public ShoppingCart getCart(Principal principal) // Principal determines whose cart to retrieve from authenticated ID
    {
        // get the currently logged-in username
        String userName = principal.getName();
        // find database user by username
        User user = this.userService.getByUserName(userName);
        int userId = user.getId();

        // use the shoppingCartService to get all items in the cart and return the cart
        return this.shoppingCartService.getByUserId(userId);
    }

    @PostMapping("/products/{productId}")
    public ResponseEntity<ShoppingCart> addItem(@PathVariable int productId, Principal principal) {

        String userName = principal.getName();
        User user = this.userService.getByUserName(userName);
        int userId = user.getId();

        return ResponseEntity.status(201).body(this.shoppingCartService.addItem(userId, productId)); // adds the product through the service and returns the updated shopping cart with 201 Created
    }


    @PutMapping("/products/{productId}")
    public ResponseEntity<ShoppingCart> updatedItem(@PathVariable int productId, @RequestBody ShoppingCartItem shoppingCart, Principal principal) {

        String userName = principal.getName();
        User user = this.userService.getByUserName(userName);
        int userId = user.getId();

        return ResponseEntity.status(200).body(this.shoppingCartService.updatedItem(userId, productId, shoppingCart.getQuantity())); // updates the quantity through the service and returns the updated shopping cart with 200 Created
    }

    @DeleteMapping
    public ResponseEntity<ShoppingCart> deleteItem(Principal principal) {

        String userName = principal.getName();
        User user = this.userService.getByUserName(userName);
        int userId = user.getId();
        return ResponseEntity.status(200).body(this.shoppingCartService.deleteCart(userId));
    }

}



    // add a DELETE method to clear all products from the current users cart
    // https://localhost:8080/cart  - return the (now empty) cart so the front end can refresh it (200 OK)}


