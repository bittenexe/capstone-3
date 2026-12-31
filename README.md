<div align="center">

<img src="assets/welcome2myspace.gif" width="420" alt="MySpace Addict">

# PC4PC?

<h1>MyShop<br><sub>a place for fits</sub></h1>

*It's 2007. Your AIM away message is up, your Top 8 is looking good, and your outfit is so fetch.*

Welcome to MyShop! A MySpace-inspired clothing store where you can discover outfits through member profiles, Style Blogs, and a little bit of Top 8 drama. This is my third capstone for Year Up United's Application Development program.

## Why MyShop?

As a kid, I taught myself how to code by making absolutely awful MySpace layouts. Between the glitter graphics, scene bangs, and hours of tweaking HTML and CSS, I fell in love with making things on the internet.

MyShop is my homage to those days, except this time there's a whole Spring Boot REST API and MySQL database behind the layout. Who would've thought? xD

## What's in my Top 8?

Browse the storefront, shop full outfits or individual pieces, read member Style Blogs, explore themed profiles and shopper catalogues, register and log in, and build your shopping cart.

Administrators can manage products and categories, while Spring Security protects restricted endpoints. Member showcase profiles are front-end features; account profile editing and checkout are future additions.

## Pic 4 Pic

<img src="assets/myshop-friends-and-fits.png" width="850" alt="Storefront and Style Blogs">

<img src="assets/myshop-shop-the-look.png" width="850" alt="Product search and category browsing">

<img src="assets/myshop-profile-to-cart.png" width="850" alt="Member profile and shopping cart">

## The Code That Made My Top 8

One of my favorite pieces of code lives in `ShoppingCartService.java`. Instead of making a database call for every product in the cart, I collect all the product IDs and fetch the products in bulk.

</div>

```java
public ShoppingCart getByUserId(int userId) {
    List<CartItem> cartItems = this.shoppingCartRepository.findByUserId(userId);

    List<Integer> productIds = new ArrayList<>();
    for (CartItem cartItem : cartItems)
        productIds.add(cartItem.getProductId());

    List<Product> products;
    products = this.productService.getProductsByIds(productIds);

    Map<Integer, Product> productMap = new HashMap<>();
    for (Product product : products)
        productMap.put(product.getProductId(), product);

    ShoppingCart shoppingCart = new ShoppingCart();

    for (CartItem cartItem : cartItems) {
        ShoppingCartItem shoppingCartItem = new ShoppingCartItem();
        shoppingCartItem.setProduct(productMap.get(cartItem.getProductId()));
        shoppingCartItem.setQuantity(cartItem.getQuantity());
        shoppingCart.add(shoppingCartItem);
    }
    return shoppingCart;
}
```

<div align="center">

The bulk lookup uses `findAllById()` to reduce database calls. The HashMap pairs each product ID (key) with its Product object (value), so I can match cart items to products without repeatedly searching the entire list. Pretty rad!

## Tech Stack

Java 17 · Spring Boot · Spring Data JPA · Spring Security · MySQL

HTML · CSS · JavaScript · Maven · Insomnia

## What's Under the Hood?

</div>

```text
capstone-3/
├── assets/
├── backend/
│   ├── database/
│   ├── src/
│   ├── openapi.yaml
│   └── pom.xml
├── frontend/
│   ├── css/
│   ├── images/
│   ├── js/
│   ├── src/
│   ├── templates/
│   ├── index.html
│   └── pom.xml
├── insomnia/
└── README.md
```

<div align="center">

## Wanna Log On?

**1.** Open the Spring Boot project in IntelliJ.  
**2.** Run `database/create_database_clothingstore.sql` on a fresh local MySQL database.  
**3.** Set `DB_USERNAME` and `DB_PASSWORD`, and `DB_NAME` if different from `clothingstore`.  
**4.** Run `ECommerceApplication.java`.  
**5.** Serve the front end locally with its API URL set to `http://localhost:8080`.

My previous full Phase 0–3 Insomnia test run: **106/106 assertions passed!**

---

*BRB, editing my profile. &lt;3*

</div>