        let slideIndex = 1;
        showSlides(slideIndex);

        // control/moves to next/prev envelope
        function plusSlides(n) {
        showSlides(slideIndex += n);
        }

        // displays the current envelope
        function currentSlide(n) {
        showSlides(slideIndex = n);
        }

        // carousel envelopes interaction function
        function showSlides(n) {
        let i;
        let slides = document.getElementsByClassName("mySlides");
        let dots = document.getElementsByClassName("dot");
        if (n > slides.length) {slideIndex = 1}
        if (n < 1) {slideIndex = slides.length}
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        slides[slideIndex-1].style.display = "block";
        dots[slideIndex-1].className += " active";
        }