const apiUrl="http://localhost:8080/api/book";

async function updateBook(){
	const id=document.getElementById("id").value;
	const title=document.getElementById("title").value;
	const author=document.getElementById("author").value;
	const category=document.getElementById("category").value;
	const available=document.getElementById("available").value;
	const coverImageUrl = document.getElementById("coverImageUrl").value;

	const book={title,author,category,available,coverImageUrl};
	const res=await fetch(`${apiUrl}/${id}`,{
	   method:"PUT",
	   headers:{"Content-Type":"application/json"},
	   body:JSON.stringify(book),
	   });
	   if(res.ok){
		alert("Book updated successfully...");
	   }
	   else{
		alert("failed to update book");
	   }
	
}