<div align="center">

<img src="assets/welcome2myspace.gif" width="420" alt="MySpace Addict">

<h1><img src="assets/heart-spinning.gif" width="32"> MyShop <img src="assets/heart-spinning.gif" width="32"><br><sub>a place for fits</sub></h1>

*It's 2007. Your AIM away message is up, your Top 8 is looking good, and your outfit is so fetch.*

Welcome to MyShop! A MySpace-inspired clothing store where you can discover outfits through member profiles, Style Blogs, and a little bit of Top 8 drama. This is my third capstone for Year Up United's Application Development program.

<h2><img src="assets/heart-spinning.gif" width="24"> Why MyShop? <img src="assets/heart-spinning.gif" width="24"></h2>

As a kid, I taught myself how to code by making absolutely awful MySpace layouts. Between the glitter graphics, scene bangs, and hours of tweaking HTML and CSS, I fell in love with making things on the internet.

MyShop is my homage to those days, except this time there's a whole Spring Boot REST API and MySQL database behind the layout. Who would've thought? xD

<h2><img src="assets/heart-spinning.gif" width="24"> What's in my Top 8? <img src="assets/heart-spinning.gif" width="24"></h2>

Browse the storefront, shop full outfits or individual pieces, read member Style Blogs, explore themed profiles and shopper catalogues, register and log in, and build your shopping cart.

Administrators can manage products and categories, while Spring Security protects restricted endpoints. Member showcase profiles are front-end features; account profile editing and checkout are future additions.

<h2><img src="assets/heart-spinning.gif" width="24"> Pic 4 Pic <img src="assets/heart-spinning.gif" width="24"></h2>

<img src="assets/myshop-friends-and-fits.png" width="850" alt="Storefront and Style Blogs">

<img src="assets/myshop-shop-the-look.png" width="850" alt="Product search and category browsing">

<img src="assets/myshop-profile-to-cart.png" width="850" alt="Member profile and shopping cart">

<h2><img src="assets/heart-spinning.gif" width="24"> The Code That Made My Top 8 <img src="assets/heart-spinning.gif" width="24"></h2>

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

<h2><img src="assets/heart-spinning.gif" width="24"> Tech Stack <img src="assets/heart-spinning.gif" width="24"></h2>

Java 17 · Spring Boot · Spring Data JPA · Spring Security · MySQL

HTML · CSS · JavaScript · Maven · Insomnia

<h2><img src="assets/heart-spinning.gif" width="24"> What's Under the Hood? <img src="assets/heart-spinning.gif" width="24"></h2>

</div>

```text
capstone-3/
├── assets/          # README visuals
├── backend/         # REST API
│   ├── database/    # SQL schema & data
│   ├── src/         # Java application
│   ├── openapi.yaml
│   └── pom.xml
├── frontend/        # MyShop storefront
│   ├── css/
│   ├── images/
│   ├── js/
│   ├── src/
│   ├── templates/
│   ├── index.html
│   └── pom.xml
├── insomnia/        # API tests
└── README.md
```

<div align="center">

<h2><img src="assets/heart-spinning.gif" width="24"> Wanna Log On? <img src="assets/heart-spinning.gif" width="24"></h2>

**1.** Open the Spring Boot project in IntelliJ.  
**2.** Run `backend/database/create_database_clothingstore.sql` on a fresh local MySQL database.  
**3.** Set `DB_USERNAME` and `DB_PASSWORD`, and `DB_NAME` if different from `clothingstore`.  
**4.** Run `ECommerceApplication.java`.  
**5.** Serve `frontend/index.html` locally with its API URL set to `http://localhost:8080`.

My previous full Phase 0–3 Insomnia test run: **106/106 assertions passed!**

<h2><img src="assets/heart-spinning.gif" width="24"> Coming Soon... <img src="assets/heart-spinning.gif" width="24"></h2>

**Phase 4 — User Profiles:** Allow members to view and update their own account profiles.

**Phase 5 — Checkout & Orders:** Turn shopping carts into completed orders and persist order details in the database.

*Stay tuned. :P*

---

*BRB, editing my profile. &lt;3*

</div>