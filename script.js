document.addEventListener("DOMContentLoaded", () => {
        // 1. Animate Progress Bars on Scroll
        const skillsSection = document.getElementById("skills");
        const progressBars = document.querySelectorAll(
          ".skill-progress .progress-bar",
        );
        let animated = false;

        const animateBars = () => {
          if (animated) return;
          progressBars.forEach((bar) => {
            const targetWidth = bar.getAttribute("data-width");
            bar.style.width = targetWidth;
          });
          animated = true;
        };

        if ("IntersectionObserver" in window && skillsSection) {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  animateBars();
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.25 },
          );
          observer.observe(skillsSection);
        } else {
          animateBars();
        }

        // 2. Auto-collapse mobile navbar on link click
        const navLinks = document.querySelectorAll("#mainNav .nav-link");
        const navCollapse = document.getElementById("mainNav");
        navLinks.forEach((link) => {
          link.addEventListener("click", () => {
            if (navCollapse.classList.contains("show")) {
              const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
              if (bsCollapse) bsCollapse.hide();
            }
          });
        });
      });

      // 3. Interactive Certificate Image Preview Handler
      function previewCertificate(input, imgId, placeholderId) {
        if (input.files && input.files[0]) {
          const reader = new FileReader();
          reader.onload = function (e) {
            const imgEl = document.getElementById(imgId);
            const placeholderEl = document.getElementById(placeholderId);
            if (imgEl && placeholderEl) {
              imgEl.src = e.target.result;
              imgEl.classList.remove("d-none");
              placeholderEl.classList.add("d-none");
            }
          };
          reader.readAsDataURL(input.files[0]);
        }
      }