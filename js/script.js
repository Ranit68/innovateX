(function(){
    emailjs.init("YOUR_PUBLIC_KEY");
})();

function scrollToPricing() {
    document.getElementById("pricing").scrollIntoView({ behavior: "smooth" });
}

function openOrder(plan) {
    document.getElementById("orderModal").style.display = "flex";
    document.getElementById("selectedPlan").value = plan;
}

function closeOrder() {
    document.getElementById("orderModal").style.display = "none";
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        this
    ).then(() => {
        alert("✅ Your enquiry has been sent successfully!");
        this.reset();
        closeOrder();
    }, () => {
        alert("❌ Failed to send. Please try again.");
    });
});
