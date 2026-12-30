package org.yearup.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.yearup.models.Category;
import org.yearup.models.Product;
import org.yearup.service.CategoryService;
import org.yearup.service.ProductService;

import java.util.List;

@RestController
@RequestMapping("/categories") // defines URL base path

@CrossOrigin // allows front-end to communicate with API
public class CategoriesController
{
    private final CategoryService categoryService;
    private final ProductService productService;


    @Autowired  // constructor injection to create bean and supplies object dependencies
    CategoriesController(CategoryService categoryService, ProductService productService) {
        this.categoryService = categoryService;
        this.productService = productService;
    }


    @GetMapping // maps an incoming HTTP GET request to this method
    public ResponseEntity<List<Category>> getAll()
    {
        return ResponseEntity.status(200).body(this.categoryService.getAllCategories());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Category> getById(@PathVariable int id)
    {
        return this.categoryService.getById(id)
                .map(category -> ResponseEntity.status(200).body(category)) // Optional<T> wraps HTTP status response in body or skips to empty 404 if null, explicitly
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{categoryId}/products") // https://localhost:8080/categories/1/products
    public ResponseEntity<List<Product>> getProductsById(@PathVariable int categoryId)
    {
        if (this.categoryService.getById(categoryId).isEmpty()) { // checks if the category exists before retrieving its products
            return ResponseEntity.notFound().build(); }
        return ResponseEntity.status(200).body(this.productService.listByCategoryId(categoryId));
    }

    @PostMapping // maps an incoming HTTP POST request to this method
    @PreAuthorize("hasRole('ADMIN')") // only allows administrators to add new category; checks before method runs / role based access control
    public ResponseEntity<Category> addCategory(@RequestBody Category category) // what data is request carrying
    {
       return ResponseEntity.status(201).body(this.categoryService.create(category)); // persists into database and returns new category
    }

    @PutMapping("/{id}") // maps an incoming HTTP PUT request to this method
    @PreAuthorize("hasRole('ADMIN')") // only allows administrators to update category; checks before method runs / role based access control
    public ResponseEntity<Category> updateCategory(@PathVariable int id, @RequestBody Category category)
    {
        return this.categoryService.update(id, category)
             .map(updatedCategory -> ResponseEntity.status(200).body(updatedCategory))
             .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}") // maps an incoming HTTP DELETE request to this method
    @PreAuthorize("hasRole('ADMIN')") // only allows administrators to delete category; checks before method runs / role based access control
    public ResponseEntity<Void> deleteCategory(@PathVariable int id)
    {
        if (this.categoryService.getById(id).isEmpty()) // checks if the category exists before deletion
            return ResponseEntity.notFound().build();

        this.categoryService.delete(id);
        return ResponseEntity.status(204).build();

    }

}
