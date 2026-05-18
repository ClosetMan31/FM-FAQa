document.addEventListener("DOMContentLoaded", function () {
    const expandables = document.querySelectorAll(".expandable");

    expandables.forEach((expandable) => {
        const button = expandable.querySelector(".expandable-titlebar");

        button.addEventListener("click", function () {
            const buttonImage = expandable.querySelector(".expand-icon");

            expandables.forEach((otherExpandable) => {
                const otherButton =
                    otherExpandable.querySelector(".expandable-titlebar");

                if (otherExpandable !== expandable) {
                    otherExpandable.classList.remove("expandable-opened");
                    otherButton.setAttribute("aria-expanded", "false");

                    otherExpandable.querySelector(".expand-icon").src =
                        "assets/images/icon-plus.svg";
                }
            });

            expandable.classList.toggle("expandable-opened");

            const isOpened =
                expandable.classList.contains("expandable-opened");

            button.setAttribute("aria-expanded", isOpened);

            buttonImage.src = isOpened
                ? "assets/images/icon-minus.svg"
                : "assets/images/icon-plus.svg";
        });
    });
});