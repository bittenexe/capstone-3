package org.yearup.service;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.yearup.models.*;
import org.yearup.repository.ShoppingCartRepository;

import java.util.List;

@Service
public class ShoppingCartService {
    // a shopping cart is built from cart rows plus a product lookup for each row
    private final ShoppingCartRepository shoppingCartRepository;
    private final ProductService productService;

    public ShoppingCartService(ShoppingCartRepository shoppingCartRepository, ProductService productService) {
        this.shoppingCartRepository = shoppingCartRepository;
        this.productService = productService;

    }

    // TODO: Fetch products before the loop to reduce database calls.
    public ShoppingCart getByUserId(int userId) {
        List<CartItem> cartItems = this.shoppingCartRepository.findByUserId(userId); // returns a list of cart items

        ShoppingCart shoppingCart = new ShoppingCart(); // empty shopping cart
        for (CartItem cartItem : cartItems) { // iterates through each cart item
            Product product = this.productService.getById(cartItem.getProductId()); // retrieves product details
            ShoppingCartItem shoppingCartItem = new ShoppingCartItem();
            shoppingCartItem.setProduct(product); // assigns the retrieved product
            shoppingCartItem.setQuantity(cartItem.getQuantity()); // assigns the quantity
            shoppingCart.add(shoppingCartItem); // adds item to the shopping cart
        }
        return shoppingCart; // returns the populated shopping cart
    }

    public ShoppingCart addItem(int userId, int productId) {
        CartItem existingItem = this.shoppingCartRepository.findByUserIdAndProductId(userId, productId);
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + 1); // increments quantity by 1
            this.shoppingCartRepository.save(existingItem); // saves updated item
        } else {
            CartItem newItem = new CartItem(); // empty cart item
            newItem.setUserId(userId); // who
            newItem.setProductId(productId); // what
            newItem.setQuantity(1); // how many
            this.shoppingCartRepository.save(newItem); // saves new item
        }
        return getByUserId(userId); // returns the new item into the shopping cart
    }

    // TODO: Rename method to updateItem.
    // TODO: Handle cases where the item isn't in the cart.
    public ShoppingCart updatedItem(int userId, int productId, int quantity) {
        CartItem existingItem = this.shoppingCartRepository.findByUserIdAndProductId(userId, productId);
        if (existingItem != null) {
            existingItem.setQuantity(quantity); // sets the quantity to the requested value
            this.shoppingCartRepository.save(existingItem); // saves updated item
        }
        return getByUserId(userId);
    }

    @Transactional
    public ShoppingCart deleteCart(int userId) {
        this.shoppingCartRepository.deleteByUserId((userId));
        return getByUserId(userId);
    }
}

