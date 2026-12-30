package org.yearup.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.yearup.models.ShoppingCart;
import org.yearup.models.ShoppingCartItem;
import org.yearup.models.User;
import org.yearup.service.ShoppingCartService;
import org.yearup.service.UserService;

import java.security.Principal;

@RestController
@RequestMapping("/cart")
@PreAuthorize("isAuthenticated()") // only logged in users should have access to these actions
@CrossOrigin // connects back and front end to same domain to avoid Same-Origin Policy
public class ShoppingCartController {

    // a shopping cart controller depends on the service layer
    private ShoppingCartService shoppingCartService;
    private UserService userService;

    @Autowired
        // constructor injection to create bean and supplies object dependencies
    ShoppingCartController(ShoppingCartService shoppingCartService, UserService userService) {
        this.shoppingCartService = shoppingCartService;
        this.userService = userService;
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

        ShoppingCart updatedCart = this.shoppingCartService.addItem(userId, productId);

        if (updatedCart == null) {
            return ResponseEntity.notFound().build(); // http 404 status code if item wasn't found
        } else {
            return ResponseEntity.status(201).body(updatedCart); // returns the new added item through the service and returns with 201 Created
        }
    }

    @PutMapping("/products/{productId}")
    public ResponseEntity<ShoppingCart> updateItem(@PathVariable int productId, @RequestBody ShoppingCartItem shoppingCart, Principal principal) {

        String userName = principal.getName();
        User user = this.userService.getByUserName(userName);
        int userId = user.getId();

        ShoppingCart updatedCart = this.shoppingCartService.updateItem(userId, productId, shoppingCart.getQuantity());

        if(shoppingCart.getQuantity() < 1) // checking for quantities less than 1
            return ResponseEntity.badRequest().build(); // http 400 status code

        if (updatedCart == null) {
            return ResponseEntity.notFound().build(); // http 404 status code if item wasn't found
        } else {
            return ResponseEntity.status(200).body(updatedCart); // returns the quantity through the service and returns the updated shopping cart with 200 Created
        }
    }

    @DeleteMapping
    public ResponseEntity<ShoppingCart> deleteCart(Principal principal) {

        String userName = principal.getName();
        User user = this.userService.getByUserName(userName);
        int userId = user.getId();
        return ResponseEntity.status(200).body(this.shoppingCartService.deleteCart(userId)); // deletes shopping cart by userId
    }

}



