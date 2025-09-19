function updateResume() {
    rName.innerText = nameInput.value;
    rRole.innerText = role.value;
    rEmail.innerText = "📧 " + email.value;
    rPhone.innerText = "📞 " + phone.value;
    rLinkedin.innerText = "🔗 " + linkedin.value;
    rEducation.innerText = education.value;
    rSummary.innerText = summary.value;
    rExperience.innerText = experience.value.replace(/\n/g, "<br>");
}

document.querySelectorAll(".form-control").forEach(el => {
    el.addEventListener("input", updateResume);
});


photoInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = ev => rPhoto.src = ev.target.result;
        reader.readAsDataURL(file);
    }
});

downloadBtn.addEventListener("click", () => {
    html2pdf().from(resume).save("resume-template1.pdf");
});

updateResume();