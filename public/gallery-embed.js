(function () {
  if (window.__FS_SON_GALLERY_LOADED) return;
  window.__FS_SON_GALLERY_LOADED = true;

  var images = [
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314142433-528-IMG_8454.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314140896-272-IMG_2617.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314140282-203-IMG_2883.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314139367-774-IMG_3237.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314138541-799-IMG_3239.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314137318-28-IMG_3244.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314136493-548-IMG_3251.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314135367-713-IMG_3506.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314134854-548-IMG_4354.jpeg",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/father-son-service-llc/images/1777314133901-981-IMG_4353.jpeg",
  ];
  var thumbs = [
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314142433-528-IMG_8454.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314140896-272-IMG_2617.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314140282-203-IMG_2883.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314139367-774-IMG_3237.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314138541-799-IMG_3239.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314137318-28-IMG_3244.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314136493-548-IMG_3251.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314135367-713-IMG_3506.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314134854-548-IMG_4354.jpeg?width=480&height=480&resize=cover&quality=50",
    "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/render/image/public/client-media/father-son-service-llc/images/1777314133901-981-IMG_4353.jpeg?width=480&height=480&resize=cover&quality=50",
  ];
  var videos = [];
  var perPage = 20;
  var tab = "images";
  var page = 0;
  var grid = document.getElementById("sg-grid");
  var pag = document.getElementById("sg-pagination");
  var tog = document.getElementById("sg-toggle");

  if (!grid || !pag) return;

  function getItems() {
    return tab === "images" ? images : videos;
  }
  function getThumbs() {
    return tab === "images" ? thumbs : videos;
  }
  function getTotal() {
    return Math.ceil(getItems().length / perPage);
  }
  function isVideo() {
    return tab === "videos";
  }

  var videoExts = ["mp4", "mov", "webm", "avi", "mkv"];
  function isVidUrl(u) {
    var ext = u.split("?")[0].split(".").pop().toLowerCase();
    return videoExts.indexOf(ext) !== -1;
  }

  var observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var img = e.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.onload = function () {
                img.classList.add("sg-loaded");
              };
              img.onerror = function () {
                if (img.dataset.full && img.src !== img.dataset.full) {
                  img.src = img.dataset.full;
                  img.onload = function () {
                    img.classList.add("sg-loaded");
                  };
                }
              };
              delete img.dataset.src;
            }
            observer.unobserve(img);
          }
        });
      },
      { rootMargin: "200px" }
    );
  }

  function render() {
    var items = getItems(),
      total = getTotal(),
      th = getThumbs();
    if (page >= total) page = Math.max(0, total - 1);
    var start = page * perPage,
      slice = items.slice(start, start + perPage),
      thSlice = th.slice(start, start + perPage);
    if (isVideo()) {
      grid.innerHTML = slice
        .map(function (u, i) {
          return (
            '<div class="sg-item" data-idx="' +
            (start + i) +
            '"><video src="' +
            u +
            '#t=0.1" muted preload="metadata"></video><div class="sg-play"></div></div>'
          );
        })
        .join("");
    } else {
      grid.innerHTML = slice
        .map(function (u, i) {
          return (
            '<div class="sg-item" data-idx="' +
            (start + i) +
            '"><img data-src="' +
            thSlice[i] +
            '" data-full="' +
            u +
            '" alt="Father & Son Service LLC project photo" decoding="async"/></div>'
          );
        })
        .join("");
      if (observer) {
        grid.querySelectorAll("img[data-src]").forEach(function (img) {
          observer.observe(img);
        });
      } else {
        grid.querySelectorAll("img[data-src]").forEach(function (img) {
          img.src = img.dataset.src;
          img.onload = function () {
            img.classList.add("sg-loaded");
          };
          img.onerror = function () {
            if (img.dataset.full) {
              img.src = img.dataset.full;
              img.onload = function () {
                img.classList.add("sg-loaded");
              };
            }
          };
        });
      }
    }
    if (total > 1) {
      var btns = '<button class="sg-page-btn" id="sg-prev">&#8249; Prev</button>';
      for (var p = 0; p < total; p++)
        btns += '<button class="sg-page-btn' + (p === page ? " active" : "") + '" data-p="' + p + '">' + (p + 1) + "</button>";
      btns += '<button class="sg-page-btn" id="sg-next">Next &#8250;</button>';
      pag.innerHTML = btns;
      pag.style.display = "flex";
      document.getElementById("sg-prev").disabled = page === 0;
      document.getElementById("sg-next").disabled = page === total - 1;
      pag.querySelectorAll("[data-p]").forEach(function (b) {
        b.onclick = function () {
          page = +b.dataset.p;
          render();
        };
      });
      document.getElementById("sg-prev").onclick = function () {
        if (page > 0) {
          page--;
          render();
        }
      };
      document.getElementById("sg-next").onclick = function () {
        if (page < total - 1) {
          page++;
          render();
        }
      };
    } else {
      pag.innerHTML = "";
      pag.style.display = "none";
    }
    grid.querySelectorAll(".sg-item").forEach(function (el) {
      el.onclick = function () {
        openLightbox(+el.dataset.idx);
      };
    });
  }

  if (tog) {
    tog.querySelectorAll(".sg-toggle-btn").forEach(function (b) {
      b.onclick = function () {
        tab = b.dataset.tab;
        page = 0;
        tog.querySelectorAll(".sg-toggle-btn").forEach(function (x) {
          x.classList.remove("active");
        });
        b.classList.add("active");
        render();
      };
    });
  }

  var overlay,
    viewIdx = 0,
    touchStartX = 0;

  function preloadAdj() {
    var items = getItems();
    var prev = (viewIdx - 1 + items.length) % items.length;
    var next = (viewIdx + 1) % items.length;
    if (!isVideo()) {
      new Image().src = items[prev];
      new Image().src = items[next];
    }
  }

  function showMedia() {
    var items = getItems();
    var old = overlay.querySelector(".sg-lb-img,.sg-lb-vid");
    if (old) {
      old.classList.remove("visible");
      old.remove();
    }
    var el;
    if (isVideo()) {
      el = document.createElement("video");
      el.className = "sg-lb-vid";
      el.src = items[viewIdx];
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.onloadeddata = function () {
        el.classList.add("visible");
      };
    } else {
      el = document.createElement("img");
      el.className = "sg-lb-img";
      el.src = items[viewIdx];
      el.onload = function () {
        el.classList.add("visible");
      };
    }
    var nav = overlay.querySelector(".next");
    overlay.insertBefore(el, nav);
    overlay.querySelector(".sg-counter").textContent = viewIdx + 1 + " / " + items.length;
    preloadAdj();
  }

  function openLightbox(i) {
    var items = getItems();
    viewIdx = i;
    overlay = document.createElement("div");
    overlay.className = "sg-overlay";
    var mediaEl;
    if (isVideo()) {
      mediaEl =
        '<video class="sg-lb-vid visible" src="' + items[i] + '" controls autoplay playsinline></video>';
    } else {
      mediaEl = '<img class="sg-lb-img visible" src="' + items[i] + '" alt="" />';
    }
    overlay.innerHTML =
      '<button class="sg-close">&times;</button><button class="sg-nav prev">&#8249;</button>' +
      mediaEl +
      '<button class="sg-nav next">&#8250;</button><div class="sg-counter">' +
      (i + 1) +
      " / " +
      items.length +
      "</div>";
    document.body.appendChild(overlay);
    setTimeout(function () {
      overlay.classList.add("active");
    }, 20);
    preloadAdj();
    overlay.querySelector(".sg-close").onclick = closeLb;
    overlay.onclick = function (e) {
      if (e.target === overlay) closeLb();
    };
    overlay.querySelector(".prev").onclick = function (e) {
      e.stopPropagation();
      viewIdx = (viewIdx - 1 + items.length) % items.length;
      showMedia();
    };
    overlay.querySelector(".next").onclick = function (e) {
      e.stopPropagation();
      viewIdx = (viewIdx + 1) % items.length;
      showMedia();
    };
    overlay.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    overlay.addEventListener(
      "touchend",
      function (e) {
        var dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 50) {
          if (dx < 0) {
            viewIdx = (viewIdx + 1) % items.length;
          } else {
            viewIdx = (viewIdx - 1 + items.length) % items.length;
          }
          showMedia();
        }
      },
      { passive: true }
    );
    document.addEventListener("keydown", onKey);
  }

  function closeLb() {
    var vid = overlay.querySelector("video");
    if (vid) vid.pause();
    overlay.classList.remove("active");
    setTimeout(function () {
      overlay.remove();
    }, 350);
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    var items = getItems();
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") {
      viewIdx = (viewIdx - 1 + items.length) % items.length;
      showMedia();
    }
    if (e.key === "ArrowRight") {
      viewIdx = (viewIdx + 1) % items.length;
      showMedia();
    }
  }

  render();
})();
