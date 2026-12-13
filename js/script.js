document.addEventListener("DOMContentLoaded", function () {

    // =======================================
    // ELEMENTS
    // =======================================

    const openButton =
        document.getElementById("openInvitation");

    const coverPage =
        document.getElementById("coverPage");

    const mainInvitation =
        document.getElementById("mainInvitation");

    const backgroundMusic =
        document.getElementById("backgroundMusic");

    const shareButton =
        document.getElementById("shareInvitation");

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    // =======================================
    // BACKGROUND MUSIC
    // =======================================

    backgroundMusic.volume = 0.5;

    backgroundMusic.loop = true;


    // =======================================
    // OPEN INVITATION
    // =======================================

    openButton.addEventListener("click", function () {

        // Prevent multiple clicks

        openButton.disabled = true;


        // Automatically play background music

        backgroundMusic.play()

            .then(function () {

                console.log("Background music started.");

            })

            .catch(function (error) {

                console.warn(
                    "Music could not be played:",
                    error
                );

            });


        // Opening animation

        coverPage.classList.add("cover-opening");


        // Display main invitation

        setTimeout(function () {

            coverPage.hidden = true;

            mainInvitation.hidden = false;

            mainInvitation.classList.add(
                "main-entrance"
            );

            window.scrollTo({

                top: 0,

                behavior: "instant"

            });


            // Initialize scroll animations

            initializeAnimations();

        }, reducedMotion ? 0 : 900);

    });


    // =======================================
    // SCROLL REVEAL ANIMATIONS
    // =======================================

    function initializeAnimations() {

        const revealElements =
            document.querySelectorAll(".reveal");


        if (
            !("IntersectionObserver" in window) ||
            reducedMotion
        ) {

            revealElements.forEach(function (element) {

                element.classList.add("active");

            });

            return;

        }


        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "active"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {

                threshold: 0.1

            }

        );


        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    }


    // =======================================
    // GOOGLE CALENDAR
    // =======================================

    function createCalendarLink(
        title,
        location,
        startDate,
        description
    ) {

        const parameters = new URLSearchParams({

            action: "TEMPLATE",

            text: title,

            dates: startDate + "/" + startDate,

            details: description,

            location: location,

            ctz: "Asia/Manila"

        });

        return "https://calendar.google.com/calendar/render?"
            + parameters.toString();

    }


    // Church
    // January 31, 2027 - 10:00 AM Philippine Time

    const churchCalendar =
        document.getElementById("churchCalendar");

    churchCalendar.href = createCalendarLink(

        "Holy Baptism of Rhion Dwayne Bautista",

        "Our Lady of Fatima Parish, Abad Santos Corner Biyaya, Bacood, Sta. Mesa, Manila",

        "20270131T020000Z",

        "You are cordially invited to the Holy Baptism of Rhion Dwayne Bautista."

    );


    // Reception
    // January 31, 2027 - 12:30 PM Philippine Time

    const receptionCalendar =
        document.getElementById("receptionCalendar");

    receptionCalendar.href = createCalendarLink(

        "Rhion Dwayne Bautista - Christening Reception",

        "Barangay 623 Hall, Makisig Street",

        "20270131T043000Z",

        "Please join us for a celebration following Rhion's Holy Baptism."

    );


    // =======================================
    // SHARE INVITATION
    // =======================================

    shareButton.addEventListener(

        "click",

        async function () {

            const invitationURL =
                window.location.href.split("#")[0];


            if (window.location.protocol === "file:") {

                alert(
                    "Please upload the website to your hosting before sharing its link."
                );

                return;

            }


            const shareData = {

                title: "Rhion Dwayne Bautista | Holy Baptism",

                text: "You are cordially invited to the Holy Baptism of Rhion Dwayne Bautista on January 31, 2027.",

                url: invitationURL

            };


            try {

                if (navigator.share) {

                    await navigator.share(shareData);

                }

                else if (navigator.clipboard) {

                    await navigator.clipboard.writeText(
                        invitationURL
                    );

                    alert(
                        "Invitation link copied!"
                    );

                }

                else {

                    prompt(
                        "Copy invitation link:",
                        invitationURL
                    );

                }

            }

            catch (error) {

                if (error.name !== "AbortError") {

                    prompt(
                        "Copy invitation link:",
                        invitationURL
                    );

                }

            }

        }

    );

});
