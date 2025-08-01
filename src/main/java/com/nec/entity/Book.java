package com.nec.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Book {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long id;
	private String title;
	private String author;
	private String category;
	private boolean available=true;
	
	@jakarta.persistence.Column(name = "cover_image_url", length = 500)
	private String coverImageUrl;

	

	public Book() {}
	
	public Book(Long id, String title, String author, String category, boolean available,String coverImageUrl) {
		super();
		this.id = id;
		this.title = title;
		this.author = author;
		this.category = category;
		this.available = available;
	    this.coverImageUrl = coverImageUrl;

	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getAuthor() {
		return author;
	}
	public void setAuthor(String author) {
		this.author = author;
	}
	public String getCategory() {
		return category;
	}
	public void setCategory(String category) {
		this.category = category;
	}
	public boolean isAvailable() {
		return available;
	}
	public void setAvailable(boolean available) {
		this.available = available;
	}
	public void setCoverImageUrl(String coverImageUrl) {
	    this.coverImageUrl = coverImageUrl;
	}
	public String getCoverImageUrl() {
	    return coverImageUrl;
	}

  
}