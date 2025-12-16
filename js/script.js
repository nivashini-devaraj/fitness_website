document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  // always safe to run
  initCommon();

  // run page-specific JS only when needed
  if (page === "home") initHome();
  if (page === "payment") initPayment();
  if (page === "myaccount") initMyAccount();
  if (page === "video_selection") initVideoSelection();
 
  
});
	//Login using local storage
	
	// Desktop elements
	const registerBtnDesktop = document.getElementById("registerBtnDesktop");
	const userIconsDesktop = document.getElementById("userIconsDesktop");
	

	// Mobile elements
	const mobileRegister = document.getElementById("mobileRegister");
	const mobileUserIcons = document.getElementById("mobileUserIcons");
	
	// Update navbar view based on login state
	function updateNavbar() {
		const loggedIn = localStorage.getItem("loggedIn") === "true";

		// Desktop view
		if (registerBtnDesktop && userIconsDesktop) {
		registerBtnDesktop.classList.toggle("d-none", loggedIn);
		userIconsDesktop.classList.toggle("d-none", !loggedIn);
		}

		// Mobile view
		if (mobileRegister && mobileUserIcons) {
		mobileRegister.classList.toggle("d-none", loggedIn);
		mobileUserIcons.classList.toggle("d-none", !loggedIn);
		}
	}
function initCommon() {
  
	// Initialize on page load
	updateNavbar();

	// Listen for "Login" button inside modal
	const loginBtn = document.getElementById("loginBtn");
	if (loginBtn) {
		loginBtn.addEventListener("click", () => {
		localStorage.setItem("loggedIn", "true");
        updateNavbar();

        // Hide the register form
        const registerForm = document.querySelector(".registermodal");
        registerForm?.classList.add("d-none");

        // Show the success message
        const successMsg = document.querySelector(".login-successful-msg");
        successMsg?.classList.remove("d-none");

        // Automatically close modal after 1 second
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById("registerModal"));
            modal?.hide();
        }, 1000);
		});
	}

	// Signup button 
	const signupBtn = document.getElementById("signup-btn");
	if (signupBtn) {
		signupBtn.addEventListener("click", () => {
		localStorage.setItem("loggedIn", "true");
		updateNavbar();	
		// Hide the register form
        const registerForm = document.querySelector(".loginmodal");
        registerForm?.classList.add("d-none");

        // Show the success message
        const successMsg = document.querySelector(".signup-successful-msg");
        successMsg?.classList.remove("d-none");

		  // Automatically close modal after 1 second
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
            modal?.hide();
        }, 1000);
		});
	}


}

function initHome(){
	 //To toggle wishlist selection image
    const wishlistIcons = document.querySelectorAll(".wishlist-icon img");

    wishlistIcons.forEach((icon) => {
      icon.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        const isLiked = icon.dataset.state === "liked";

        icon.src = isLiked
          ? icon.dataset.unliked
          : icon.dataset.liked;

        icon.dataset.state = isLiked ? "unliked" : "liked";
      });
    });		
}


function initPayment() {
       
    const nextButtons = document.querySelectorAll(".next-btn");

    nextButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();

            const current = btn.closest(".step-container");
            current.classList.add("d-none");

            const nextId = btn.dataset.next;
            const nextContainer = document.getElementById(nextId);
            nextContainer.classList.remove("d-none");

           
            if (nextId === "step3") {
                setTimeout(() => {
                    window.location.href = "after_subscribe.html"; 
                }, 2000); 
            }
        });
    });

}

function initMyAccount() {
	const logoutBtnDesktop = document.getElementById("logoutBtnDesktop");

	document.querySelectorAll(".focus-fill").forEach(input => {
    
	input.addEventListener("focus", function () {
			this.value = this.dataset.fill;  
		});
	});

	// Logout buttons
	logoutBtnDesktop?.addEventListener("click", () => {
		
		localStorage.removeItem("loggedIn");
		updateNavbar();
		window.location.href = "index.html";
		 // show the register form
        const registerForm = document.querySelector(".registermodal");
        registerForm?.classList.remove("d-none");

        // hide the success message
        const successMsg = document.querySelector(".login-successful-msg");
        successMsg?.classList.add("d-none");

		
	});

}


function initVideoSelection(){
document.querySelectorAll(".lesson-card").forEach(card => {
    card.addEventListener("click", () => {
        const url = card.dataset.url;
        window.location.href = url;
    });
});
}





  
	
