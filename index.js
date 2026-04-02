!function() {
    const loader = document.querySelector(".loader")

    if (loader) {

        window.addEventListener("load", function() {

            setTimeout(function() {
                loader.classList.add("loaded")
            }, 5000)
        })
    }
}()