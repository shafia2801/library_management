const apiUrl="http://localhost:8080/api/book";

document.getElementById("add-form").addEventListener("submit",async(e)=>{
	e.preventDefault();
    const title=document.getElementById("title").value;
    const author=document.getElementById("author").value;
    const category=document.getElementById("category").value;
    const available=document.getElementById("available").value;
	const coverImageUrl = document.getElementById("coverImageUrl").value;
	

    const book={title,author,category,available,coverImageUrl}
    const res=await fetch(apiUrl,{
		method:"POST",
		headers:{"Content-type":"application/json"},
		body:JSON.stringify(book)
	});
	if(res.ok){
		alert("added");
	}
	else{
		alert("not added");
	}
})
