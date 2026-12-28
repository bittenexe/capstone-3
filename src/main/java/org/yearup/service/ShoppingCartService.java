package org.yearup.service;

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

    public ShoppingCart getByUserId(int userId) {
        // load the user's cart rows, look up each product, and build the ShoppingCart
        List<CartItem> cartItem = this.shoppingCartRepository.findByUserId(userId); // returns a list of cart items

        ShoppingCart shoppingCart = new ShoppingCart(); // empty shopping cart
        for (CartItem cartItems : cartItem) { // iterates through each cart item
            Product product = this.productService.getById(cartItems.getProductId()); // retrieves product details by id
            ShoppingCartItem addedIntoCart = new ShoppingCartItem(); // instantiate a new shopping cart item
            addedIntoCart.setProduct(product); // assigns the retrieved product
            addedIntoCart.setQuantity(cartItems.getQuantity()); // retrieves and assigns the quantity
            shoppingCart.add(addedIntoCart); // adds item to the shopping cart
        }
        return shoppingCart; // returns the populated shopping cart
    }


    public ShoppingCart addItem(int userId, int productId) {
        CartItem existing = this.shoppingCartRepository.findByUserIdAndProductId(userId, productId);
        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + 1);
            shoppingCartRepository.save(existing);// retrieve the quantity, add by 1, update
        } else {
            CartItem newItem = new CartItem(); // empty item in shopping cart
            newItem.setUserId(userId); // who
            newItem.setProductId(productId); // what
            newItem.setQuantity(1); // sets to 1 quantity
            shoppingCartRepository.save(newItem); // saves new Item
        }
        return getByUserId(userId); // returns full shopping cart
    }
}

