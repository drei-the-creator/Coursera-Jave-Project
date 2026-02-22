/*Name this external file gallery.js*/

function upDate(previewPic){
    console.log("Mouse is over an image!");
    console.log("Image alt text: ", previewPic.alt);
    console.log("Image source: ", previewPic.src);
    document.getElementById('image').innerHTML = previewPic.alt;
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src +"')";

	}

	function unDo(){
        console.log("Mouse left the image!");
        document.getElementById('image').style.backgroundImage = "url('')";
        document.getElementById('image').innerHTML = "Hover over an image below to display here.";
	}

    function initializeGallery() {
        console.log("Gallery initialized. Adding tabindex to images.");

            let galleryImages = document.querySelectorAll('.preview'); 

    for (let i = 0; i < galleryImages.length; i++) {
       
        galleryImages[i].setAttribute("tabindex", "0");
    }
}