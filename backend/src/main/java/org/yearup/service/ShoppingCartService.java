package org.yearup.service;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.yearup.models.*;
import org.yearup.repository.ShoppingCartRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
public class ShoppingCartService {
    // a shopping cart is built from cart rows plus a product lookup for each row
    private final ShoppingCartRepository shoppingCartRepository;
    private final ProductService productService;

    public ShoppingCartService(ShoppingCartRepository shoppingCartRepository, ProductService productService) {
        this.shoppingCartRepository = shoppingCartRepository;
        this.productService = productService;
    }

    // builds the shopping cart using bulk product lookups and a HashMap for less database calls
    public ShoppingCart getByUserId(int userId) {
        List<CartItem> cartItems = this.shoppingCartRepository.findByUserId(userId); // returns a list of cart items

        List<Integer> productIds = new ArrayList<>(); // list holds type object of integers (ids)
        for (CartItem cartItem : cartItems)
            productIds.add(cartItem.getProductId()); // retrieves all product ids into the new ArrayList

        List<Product> products;
        products = this.productService.getProductsByIds(productIds); // products added to a list of products by productId

        Map<Integer, Product> productMap = new HashMap<>(); // KVP productId : Product into new HashMap

        for (Product product : products)
            productMap.put(product.getProductId(), product); // put KVP into map

        ShoppingCart shoppingCart = new ShoppingCart(); // empty shopping cart

        for (CartItem cartItem : cartItems) { // iterates through each cart item
            ShoppingCartItem shoppingCartItem = new ShoppingCartItem();
            shoppingCartItem.setProduct(productMap.get(cartItem.getProductId())); // empty shoppingCartItem -> getting matching id to Product value from hashmap
            shoppingCartItem.setQuantity(cartItem.getQuantity()); // assigns the quantity
            shoppingCart.add(shoppingCartItem); // adds item to the shopping cart
        }
        return shoppingCart; // returns the populated shopping cart
    }

    public ShoppingCart addItem(int userId, int productId) {
        Product product = this.productService.getById(productId);

        if (product == null) { // checks if the product exists in the database
            return null;
        }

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

    public ShoppingCart updateItem(int userId, int productId, int quantity) {
        CartItem existingItem = this.shoppingCartRepository.findByUserIdAndProductId(userId, productId);

        if (quantity <= 0) {
            throw new IllegalArgumentException("Quantity must be positive"); // throws exception when quantity is less than 0
        }

        if (existingItem != null) {
            existingItem.setQuantity(quantity); // sets the quantity to the requested value
            this.shoppingCartRepository.save(existingItem); // saves updated item
        } else {
            throw new RuntimeException("Item not found."); // handle cases where the item isn't in the cart
        }
        return getByUserId(userId);
    }

    @Transactional // executes in a transaction
    public ShoppingCart deleteCart(int userId) {
        this.shoppingCartRepository.deleteByUserId((userId));
        return getByUserId(userId); // returns empty shopping cart by userId
    }
}

