(function ($) {
  "use strict";

  // init Chocolat light box
  var initChocolat = function () {
    Chocolat(document.querySelectorAll(".image-link"), {
      imageSize: "contain",
      loop: true,
    });
  };

  // init jarallax parallax
  var initJarallax = function () {
    jarallax(document.querySelectorAll(".jarallax"));

    jarallax(document.querySelectorAll(".jarallax-keep-img"), {
      keepImg: true,
    });
  };

  $(document).ready(function () {
    /* Video */
    var $videoSrc;
    $(".play-btn").click(function () {
      $videoSrc = $(this).data("src");
    });

    $("#myModal").on("shown.bs.modal", function (e) {
      $("#video").attr(
        "src",
        $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0"
      );
    });

    $("#myModal").on("hide.bs.modal", function (e) {
      $("#video").attr("src", $videoSrc);
    });

    // testimonial swiper
    var swiper = new Swiper(".testimonial-swiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        640: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    });

    // project swiper
    var swiper = new Swiper(".project-swiper", {
      slidesPerView: 4,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 10,
        },
        1400: {
          slidesPerView: 4,
          spaceBetween: 10,
        },
      },
    });

    // product single page
    var thumb_slider = new Swiper(".product-thumbnail-slider", {
      autoplay: true,
      loop: true,
      spaceBetween: 8,
      slidesPerView: 4,
      freeMode: true,
      watchSlidesProgress: true,
    });

    var large_slider = new Swiper(".product-large-slider", {
      autoplay: true,
      loop: true,
      spaceBetween: 10,
      effect: "fade",
      thumbs: {
        swiper: thumb_slider,
      },
    });

    window.addEventListener("load", (event) => {
      //isotope
      $(".isotope-container").isotope({
        // options
        itemSelector: ".item",
        layoutMode: "masonry",
      });

      // Initialize Isotope
      var $container = $(".isotope-container").isotope({
        // options
        itemSelector: ".item",
        layoutMode: "masonry",
      });

      $(document).ready(function () {
        //active button
        $(".filter-button").click(function () {
          $(".filter-button").removeClass("active");
          $(this).addClass("active");
        });
      });

      // Filter items on button click
      $(".filter-button").click(function () {
        var filterValue = $(this).attr("data-filter");
        if (filterValue === "*") {
          // Show all items
          $container.isotope({ filter: "*" });
        } else {
          // Show filtered items
          $container.isotope({ filter: filterValue });
        }
      });
    });

    initChocolat();
    initJarallax();

    (function (factory) {
      "use strict";
      if (typeof define === "function" && define.amd) {
        define(["jquery", "./blueimp-gallery"], factory);
      } else {
        factory(window.jQuery, window.blueimp.Gallery);
      }
    })(function ($, Gallery) {
      "use strict";

      $.extend(Gallery.prototype.options, {
        useBootstrapModal: true,
      });

      var close = Gallery.prototype.close,
        imageFactory = Gallery.prototype.imageFactory,
        videoFactory = Gallery.prototype.videoFactory,
        textFactory = Gallery.prototype.textFactory;

      $.extend(Gallery.prototype, {
        modalFactory: function (obj, callback, factoryInterface, factory) {
          if (!this.options.useBootstrapModal || factoryInterface) {
            return factory.call(this, obj, callback, factoryInterface);
          }
          var that = this,
            modalTemplate = this.container.children(".modal"),
            modal = modalTemplate
              .clone()
              .show()
              .on("click", function (event) {
                // Close modal if click is outside of modal-content:
                if (
                  event.target === modal[0] ||
                  event.target === modal.children()[0]
                ) {
                  event.preventDefault();
                  event.stopPropagation();
                  that.close();
                }
              }),
            element = factory.call(
              this,
              obj,
              function (event) {
                callback({
                  type: event.type,
                  target: modal[0],
                });
                modal.addClass("in");
              },
              factoryInterface
            );
          modal
            .find(".modal-title")
            .text(element.title || String.fromCharCode(160));
          modal.find(".modal-body").append(element);
          return modal[0];
        },

        imageFactory: function (obj, callback, factoryInterface) {
          return this.modalFactory(
            obj,
            callback,
            factoryInterface,
            imageFactory
          );
        },

        videoFactory: function (obj, callback, factoryInterface) {
          return this.modalFactory(
            obj,
            callback,
            factoryInterface,
            videoFactory
          );
        },

        textFactory: function (obj, callback, factoryInterface) {
          return this.modalFactory(
            obj,
            callback,
            factoryInterface,
            textFactory
          );
        },

        close: function () {
          this.container.find(".modal").removeClass("in");
          close.call(this);
        },
      });
    });

    /*
     * Bootstrap Image Gallery JS Demo 3.0.1
     * https://github.com/blueimp/Bootstrap-Image-Gallery
     *
     * Copyright 2013, Sebastian Tschan
     * https://blueimp.net
     *
     * Licensed under the MIT license:
     * https://www.opensource.org/licenses/MIT
     */

    /*jslint unparam: true */
    /*global blueimp, $ */

    $(function () {
      "use strict";

      // Load demo images from flickr:
      $.ajax({
        // Flickr API is SSL only:
        // https://code.flickr.net/2014/04/30/flickr-api-going-ssl-only-on-june-27th-2014/
        url: "https://api.flickr.com/services/rest/",
        data: {
          format: "json",
          method: "flickr.interestingness.getList",
          api_key: "7617adae70159d09ba78cfec73c13be3", // jshint ignore:line
        },
        dataType: "jsonp",
        jsonp: "jsoncallback",
      }).done(function (result) {
        var linksContainer = $("#links"),
          baseUrl;
        // Add the demo images as links with thumbnails to the page:
        $.each(result.photos.photo, function (index, photo) {
          baseUrl =
            "https://farm" +
            photo.farm +
            ".static.flickr.com/" +
            photo.server +
            "/" +
            photo.id +
            "_" +
            photo.secret;
          $("<a/>")
            .append($("<img>").prop("src", baseUrl + "_s.jpg"))
            .prop("href", baseUrl + "_b.jpg")
            .prop("title", photo.title)
            .attr("data-gallery", "")
            .appendTo(linksContainer);
        });
      });

      $("#borderless-checkbox").on("change", function () {
        var borderless = $(this).is(":checked");
        $("#blueimp-gallery").data("useBootstrapModal", !borderless);
        $("#blueimp-gallery").toggleClass(
          "blueimp-gallery-controls",
          borderless
        );
      });

      $("#fullscreen-checkbox").on("change", function () {
        $("#blueimp-gallery").data("fullScreen", $(this).is(":checked"));
      });

      $("#image-gallery-button").on("click", function (event) {
        event.preventDefault();
        blueimp.Gallery($("#links a"), $("#blueimp-gallery").data());
      });

      $("#video-gallery-button").on("click", function (event) {
        event.preventDefault();
        blueimp.Gallery(
          [
            {
              title: "Sintel",
              href: "https://archive.org/download/Sintel/sintel-2048-surround_512kb.mp4",
              type: "video/mp4",
              poster: "https://i.imgur.com/MUSw4Zu.jpg",
            },
            {
              title: "Big Buck Bunny",
              href:
                "https://upload.wikimedia.org/wikipedia/commons/7/75/" +
                "Big_Buck_Bunny_Trailer_400p.ogg",
              type: "video/ogg",
              poster:
                "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/" +
                "Big.Buck.Bunny.-.Opening.Screen.png/" +
                "800px-Big.Buck.Bunny.-.Opening.Screen.png",
            },
            {
              title: "Elephants Dream",
              href:
                "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/83/" +
                "Elephants_Dream_%28high_quality%29.ogv/" +
                "Elephants_Dream_%28high_quality%29.ogv.360p.webm",
              type: "video/webm",
              poster:
                "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/" +
                "Elephants_Dream_s1_proog.jpg/800px-Elephants_Dream_s1_proog.jpg",
            },
            {
              title: "LES TWINS - An Industry Ahead",
              type: "text/html",
              youtube: "zi4CIXpx7Bg",
            },
            {
              title: "KN1GHT - Last Moon",
              type: "text/html",
              vimeo: "73686146",
              poster:
                "https://secure-a.vimeocdn.com/ts/448/835/448835699_960.jpg",
            },
          ],
          $("#blueimp-gallery").data()
        );
      });
    });
  }); // End of a document
})(jQuery);
