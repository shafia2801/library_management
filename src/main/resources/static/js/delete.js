const apiUrl="http://localhost:8080/api/book";
async function deleteBook(){
	const id=document.getElementById("delete-id").value;
	const res=await fetch(`${apiUrl}/${id}`,{
		method:"DELETE",
	});
	if(res.ok){
		alert("book deleted successfully");
	}
	else{
		alert("not deleted");
	}
}