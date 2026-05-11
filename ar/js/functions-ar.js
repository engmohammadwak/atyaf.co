/*!

 * Atyaf - Functions Core (c) 2016 Bahaa Samir <bahaasamir.me>

 */

$(function () {
  // define variables

  var sections = ["#home", "#services", "#projects", "#gallery"],
    window_width = $(window).width(),
    window_height = $(window).height(),
    isActive = true,
    isMobile = false,
    isPageReady = false,
    isSiteReady = true,
    timer,
    isLoaded = false;

  // Check device & broweser

  if (
    /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(
      navigator.userAgent
    ) ||
    /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
      navigator.userAgent.substr(0, 4)
    )
  )
    isMobile = true;

  // Behaviours

  $(window).load(function () {
    isLoaded = true;
  });

  window.onfocus = function () {
    isActive = true;
  };

  window.onblur = function () {
    isActive = false;
  };

  var waitForFinalEvent = (function () {
    var timers = {};

    return function (callback, ms, uniqueId) {
      if (!uniqueId) {
        uniqueId = "uniqueId";
      }

      if (timers[uniqueId]) {
        clearTimeout(timers[uniqueId]);
      }

      timers[uniqueId] = setTimeout(callback, ms);
    };
  })();

  // Loader
  const windowHash = window.location.hash;
  // window.addEventListener("load", (event) => {
  //   console.log("test after loaded");
  //   const windowHash = window.location.hash;
  //   const windowHashId = windowHash.replace("#!", "");
  //   if (windowHash) {
  //     console.log("new " + windowHashId);
  //     resetSections();
  //     $(".section").hide();
  //     $("#" + windowHashId).show();
  //     if (windowHashId == "o2cms") {
  //       O2CMS();
  //     }
  //   }
  // });
  intrvl = setInterval(function () {
    if (isActive == true && isLoaded == true) {
      $(".unload").fadeOut(function () {
        if ($("#home").length != 0 && windowHash == '') {
          adjust();

          Home();
        }
      });

      clearInterval(intrvl);
    }
  }, 500);

  // On page resize

  $(window).on("resize", function () {
    adjust();

    waitForFinalEvent(function () {
      adjust();
    }, 200);
  });

  // Adjustment

  function adjust() {
    var is_chrome = navigator.userAgent.indexOf("Chrome") > -1,
      is_safari = navigator.userAgent.indexOf("Safari") > -1,
      o2_browser = $(".o2_browser_set"),
      o2_browser_width = o2_browser.innerWidth();

    window_width = $(window).width() - 60;

    window_height = $(window).height();

    if (is_chrome && is_safari) {
      is_safari = false;
    }

    if (!is_safari) {
    }

    $(".g_photos").css("margin-top", window_height);

    o2_browser.css("margin-left", -o2_browser_width / 2);
  }

  function Core() {
    $(".lang_icon").click(function () {
      if (!$(this).hasClass("active")) {
        $(this).add(".m_lang").addClass("active");
      } else {
        $(this).add(".m_lang").removeClass("active");
      }
    });

    $(".m_lang").mouseleave(function () {
      var icon = $(".lang_icon");

      if (icon.hasClass("active")) {
        $(".m_lang").add(icon).removeClass("active");
      }
    });

    $(".m_icon").click(function () {
      if (isSiteReady == true) {
        isSiteReady = false;

        if (!$(this).hasClass("active")) {
          $(this).addClass("active");

          $(".menu").transit({ x: 0 }, 400, "easeInOutCubic");

          var ele = $(".menu").find("._x");

          ele.each(function (i) {
            setTimeout(function () {
              ele
                .eq(i)
                .transit(
                  { x: 0, opacity: 1 },
                  600,
                  "easeInOutCubic",
                  function () {
                    if (ele.length == i + 1) {
                      isSiteReady = true;
                    }
                  }
                );
            }, 80 * (i + 1));
          });
        } else {
          closeMenu();
        }
      }
    });

    $(".m_social").click(function () {
      if (isSiteReady == true) {
        if (!$(this).hasClass("active")) {
          isSiteReady = false;

          $(this).addClass("active");

          $(".social_set")
            .stop()
            .show()
            .animate({ opacity: 1 }, function () {
              var ele = $(this).find("._y");

              ele.each(function (i) {
                setTimeout(function () {
                  ele
                    .eq(i)
                    .transit(
                      { y: 0, opacity: 1 },
                      600,
                      "easeInOutCubic",
                      function () {
                        if (ele.length == i + 1) {
                          isSiteReady = true;
                        }
                      }
                    );
                }, 80 * (i + 1));
              });
            });
        } else {
          closeSocial();
        }
      }
    });

    $(".link").click(function () {
      var id = $(this).attr("data-id"),
        active = $(".link.active");

      $(".link").removeClass("active");

      $(this).addClass("active");

      closeMenu();

      $(".unload").fadeIn(function () {
        resetSections();

        $(".section").hide();

        $("#" + id).show();

        if (id == "gallery") {
          gallery();
        }

        if (id == "o2cms") {
          O2CMS();
        }

        adjust();

        $(this).delay(2500).fadeOut();
      });
    });

    $(".back").click(function () {
      $(".link[data-id=projects]").click();
    });

    $(".m_logo a").click(function () {
      $(".link[data-id=home]").click();
    });

    function closeSocial() {
      isSiteReady = false;

      $(".m_social").removeClass("active");

      $(".social_set")
        .stop()
        .animate({ opacity: 0 }, 400, "easeInOutCubic", function () {
          $(this).hide().find("._y").css({ y: "100%", opacity: 0 });

          isSiteReady = true;
        });
    }

    function closeMenu() {
      isSiteReady = false;

      $(".m_icon").removeClass("active");

      $(".menu")
        .stop()
        .transit({ x: "100%" }, 800, "easeInOutCubic", function () {
          $(this).find("._x").css({ x: 80, opacity: 0 });

          isSiteReady = true;
        });
    }
  }

  Core();

  function resetSections() {
    function resetHome() {
      var a = $(sections[0]).find("._out"),
        b = $(sections[0]).find(".main_visual i");

      a.css({ y: 0, opacity: 1 });

      b.removeClass("out").css({ y: "100%" });

      $("body").removeClass("light");

      $("section").removeClass("ready");

      $(sections[0]).addClass("ready").find(".main_btn").removeClass("active");
    }

    resetHome();

    function resetServices() {
      var a = $(sections[1]).find(".srv_bg i"),
        b = $(sections[1]).find(".srv_box");

      a.css({ y: 0, x: 0 });

      b.css({ y: 0, opacity: 1 });

      $("section").removeClass("ready");

      $(sections[1]).addClass("ready");
    }

    resetServices();

    function resetProjects() {
      $(".project_details").hide();

      $("#getProject").html("");

      Projects("direct");
    }

    resetProjects();
  }

  function Home() {
    var ease = "easeInOutCubic",
      a = $(sections[0]).find("h1 > span"),
      b = $(sections[0]).find("h1 > i"),
      c = 0,
      d = 2000,
      e = 150,
      f = false,
      g = $(sections[0]).find(".main_visual i"),
      y = $(sections[0]).find(".main_visual"),
      z = $(sections[0]).find("._y"),
      h;

    $(sections[0]).show();

    for (
      var j, x, i = a.length;
      i;
      j = parseInt(Math.random() * i), x = a[--i], a[i] = a[j], a[j] = x
    );

    function fadeInNextLI() {
      a.eq(c++).animate({ opacity: 1 }, d);

      if (c != a.length) {
        setTimeout(fadeInNextLI, e);
      } else {
        f = true;

        setTimeout(CleanText, d);
      }
    }

    function CleanText() {
      $(sections[0])
        .find("h1 span")
        .each(function () {
          $(this).replaceWith(this.childNodes);
        });
    }

    b.animate({ opacity: 1 }, d / 2.5, function () {
      fadeInNextLI();
    });

    h = setInterval(function () {
      if (f == true) {
        clearInterval(h);

        z.each(function (i) {
          setTimeout(function () {
            z.eq(i).transit({ y: 0, opacity: 1 }, d / 1.2, ease, function () {
              if (i == z.length - 1) {
                isPageReady = true;

                $(sections[0]).addClass("ready");
              }
            });
          }, e * 1.5 * (i + 1));
        });

        g.each(function (i) {
          setTimeout(function () {
            g.eq(i).transit({ y: "-100%" }, d / 1.2, ease, function () {
              $(this).css({ y: "100%" });
            });
          }, e * 1.5 * (i + 1));
        });
      }
    }, 200);

    $(sections[0])
      .find(".main_btn")
      .click(function () {
        var a = $(sections[0]).find("._out");

        if (isPageReady == true) {
          isPageReady = false;

          Services();

          $(this).addClass("active");

          $("body").addClass("light");

          a.each(function (i) {
            setTimeout(function () {
              a.eq(i).transit(
                { y: -100, opacity: 0 },
                d / 2,
                ease,
                function () {
                  if (i == a.length - 1) {
                    isPageReady = true;

                    $(sections[0]).removeClass("ready");
                  }
                }
              );
            }, e * (i + 1));
          });

          g.each(function (i) {
            setTimeout(function () {
              g.eq(i)
                .addClass("out")
                .transit({ y: 0 }, d / 2, ease);
            }, e * (i + 1));
          });
        }
      });
  }

  function Services() {
    var a = $(".srv_bg span"),
      b = $(".srv_bg i"),
      y = $(".srv_row"),
      z = $(".srv_box"),
      ease = "easeInOutCubic",
      d = 2000,
      e = 150;

    $(sections[1]).removeClass("ready").show();

    b.each(function (i) {
      $(this).css({ y: "100%" });

      b.eq(3).css({ y: 0, x: "-100%" });

      setTimeout(function () {
        b.eq(i).transit({ y: 0, x: 0 }, d, ease);
      }, e * (i + 1));
    });

    y.find(z).each(function (i) {
      $(this).click(function () {
        Projects();
      });

      y.find(z).css({ y: 80, opacity: 0 });

      setTimeout(function () {
        y.find(z)
          .eq(i)
          .transit({ y: 0, opacity: 1 }, d / 2, ease, function () {
            if (z.length == i + 1) {
              $(sections[1]).addClass("ready");
            }
          });
      }, e * (i + 1));
    });
  }

  function Projects(type) {
    var a = $(".fk_box"),
      b = $(".project_part"),
      c = 0,
      d = 800,
      e = 100,
      m = $(".m_projects").find("._y"),
      ease = "easeInOutCubic";

    isPageReady = false;

    $(sections[2]).show();

    if (type == "direct") {
      b.removeClass("active").css({ "z-index": "" });

      $(".project_inner").css({ opacity: 0 });

      $(".projects_panel").show().css({ opacity: 1 });
    } else {
      $(".projects_panel").stop().hide();
    }

    m.each(function (i) {
      setTimeout(function () {
        m.eq(i).transit({ y: 0, opacity: 1 }, d / 2, ease, function () {
          if (m.length == i + 1) {
            isPageReady = true;
          }
        });
      }, e * (i + 1));
    });

    for (
      var j, x, i = a.length;
      i;
      j = parseInt(Math.random() * i), x = a[--i], a[i] = a[j], a[j] = x
    );

    function fadeInNextLI() {
      a.css({ opacity: 0 })
        .eq(c++)
        .animate({ opacity: 1 }, d, ease);

      if (c != a.length) {
        setTimeout(fadeInNextLI, e);
      } else {
        ShowRealProjects();
      }
    }

    fadeInNextLI();

    function ShowRealProjects() {
      $(".projects_panel").fadeIn(800, ease, function () {
        $(".project_inner").show();

        a.css({ opacity: 0 });

        $(sections[2]).addClass("ready");

        isPageReady = true;
      });
    }

    function setClip() {
      var _a = b.length,
        _b = parseInt(window_width / 4),
        _c = parseInt(_a * _b),
        _d = $(".projects_panel"),
        _e = $(".projects_slide");

      _d.css("width", _c);

      _e.each(function (i) {
        var _x = $(this).find(b),
          _y = _x.length,
          _z = parseInt(_b * _y);

        $(this).css("width", _z);

        _x.each(function (i) {
          var t = $(this),
            _b = parseInt((window_width / 4) * i),
            _c = parseInt(window_width / 4);

          if (i == 0) {
            t.css(
              "clip",
              "rect(0, " + _c + "px, " + window_height + "px, 0"
            ).attr({
              "data-rect-right": _c,

              "data-rect-left": 0,
            });
          } else {
            t.css(
              "clip",
              "rect(0, " +
                parseInt(_b + _c) +
                "px, " +
                window_height +
                "px, " +
                _b +
                "px"
            ).attr({
              "data-rect-right": parseInt(_b + _c),

              "data-rect-left": _b,
            });
          }
        });
      });
    }

    setClip();

    b.mouseenter(function () {
      var t = $(this),
        id = $(this).attr("data-id"),
        target = $(".project_full[data-id=" + id + "]"),
        new_rect_right = parseInt($(this).attr("data-rect-right")) + 50,
        new_rect_left = parseInt($(this).attr("data-rect-left")) - 50;

      if (!$(this).hasClass("active")) {
        setClip();

        resetBars();

        $(".project_full").css({ opacity: 0 }).removeClass("active");

        target.css({ opacity: 1 }, "400", ease).addClass("active");

        t.css(
          "clip",
          "rect( 0, " +
            new_rect_right +
            "px, " +
            window_height +
            "px," +
            new_rect_left +
            "px )"
        );
      }
    }).click(function () {
      var t = $(this),
        id = t.attr("data-id");

      window_width = $(window).width() - 60;

      window_height = $(window).height();

      t.addClass("active").css({
        clip: "rect( 0, " + window_width + "px, " + window_height + "px, 0 )",

        "z-index": 99,
      });

      $(".project_inner").css({ opacity: 1 });

      $(".projects_panel")
        .stop()
        .animate({ opacity: 0 }, 800, function () {
          $(this).hide();

          $(".project_details").fadeIn();

          $.ajax({
            type: "get",

            url: "inc/project.php?id=" + id,

            success: function (data) {
              $("#getProject").html(data);
            },
          });
        });
    });

    $(".project_details").on("scroll", function () {
      var a = $(this),
        b = a.scrollTop(),
        fadeStart = 0,
        fadeUntil = window_height / 2;

      if (b <= fadeStart) {
        opacity = 1;
      } else if (b <= fadeUntil) {
        opacity = 1 - b / fadeUntil;
      }

      $(".project_full.active").css({ opacity: opacity });
    });

    $(".projects_panel").mouseleave(function () {
      if (!$(".project_part.active").length == 0) {
        resetBars();
      }
    });

    function resetBars() {
      b.each(function () {
        var g = $(this),
          rect_right = $(this).attr("data-rect-right"),
          rect_left = $(this).attr("data-rect-left");

        g.css(
          "clip",
          "rect( 0, " +
            rect_right +
            "px, " +
            window_height +
            "px," +
            rect_left +
            "px )"
        );
      });
    }

    resetBars();

    $(window).on("resize", function () {
      waitForFinalEvent(function () {
        window_width = $(window).width() - 60;

        window_height = $(window).height();

        setClip();
      }, 200);
    });
  }

  function gallery() {
    var showGallery = true,
      fadeStart = 0,
      fadeUntil = window_height / 2,
      fading = $(".g_main"),
      n_f = $(".g_head"),
      opacity = 0,
      p = 0,
      c = $(".g_photos_row"),
      d = $(".g_photo"),
      interval,
      px;

    var scene_A = document.getElementById("gallery");

    if (scene_A != null) {
      px = new Parallax(scene_A);
    }

    $("._h").animate({ opacity: 1 }, 1000);

    $(".g_photos_set").on("scroll", function () {
      var a = $(this),
        b = a.scrollTop(),
        e = "easeInOutCubic",
        f = 600,
        g;

      window_height = $(window).height();

      if (b <= fadeStart) {
        opacity = 1;

        p = 0;
      } else if (b <= fadeUntil) {
        opacity = 1 - b / fadeUntil;

        p = -b / 6;
      }

      fading.css({ opacity: opacity });

      n_f.css({ y: p });

      if (showGallery == true) {
        if (b > window_height / 4 && b < window_height) {
          showGallery = false;

          c.find(d).each(function (i) {
            g = setTimeout(function () {
              c.find(d)
                .eq(i)
                .transit({ y: 0, opacity: 1 }, f, e, function () {
                  if (d.length == i + 1) {
                  }
                });
            }, 30 * (i + 1));

            $(this).data("hide", g);
          });
        }
      }

      if (b == 0 && showGallery == false) {
        resetPhotos();
      }
    });

    function resetPhotos() {
      d.each(function () {
        window.clearTimeout($(this).data("hide"));
      });

      d.stop(true, true, true)
        .css({ y: window_height, opacity: 0 })
        .find("i")
        .stop(true, true, true)
        .css({
          y: 0,

          x: 0,
        });

      showGallery = true;
    }

    resetPhotos();

    function autoAdvance() {
      var current = $(".g_para_set p.active"),
        nxt;

      current.is(":last-child")
        ? (nxt = $(".g_para_set p").eq(0))
        : (nxt = current.next());

      nxt.click();
    }

    $(".g_para_set p").click(function () {
      var $t = $(this);

      $(".g_para_set p").removeClass("active");

      setTimeout(function () {
        $t.addClass("active");
      }, 300);
    });

    $(".g_para_set p").eq(0).click();

    clearInterval(interval);

    interval = setInterval(function () {
      autoAdvance();
    }, 4000);
  }

  function O2CMS() {
    var a = $(".o2_intro"),
      b = $(".o2_info"),
      c = $("._animate"),
      d = $(".o2_container");

    a.add(b).find(c).stop().removeAttr("style");

    d.animate({ scrollTop: 10 }, 20);

    var scene_B = document.getElementById("o2cms");

    if (scene_B != null) {
      px = new Parallax(scene_B);
    }

    function ANI(t) {
      var ele = t.find(c);

      ele.each(function (i) {
        setTimeout(function () {
          ele.eq(i).transit({ y: 0, x: 0, opacity: 1 }, 800, "easeInOutCubic");
        }, 120 * (i + 1));
      });
    }

    setTimeout(function () {
      ANI(a);
    }, 3000);

    d.on("scroll", function () {
      var e = $(this),
        f = e.scrollTop();

      if (f >= 100) {
        ANI(b);
      }
    });
  }

  function Forms() {
    $(".form_input > input, textarea")
      .focus(function () {
        $(this).parent(".form_input").addClass("focus");
      })
      .blur(function () {
        var val = $(this).val();

        if (val == "") {
          $(this).parent(".form_input").removeClass("focus");
        }
      });

    $(".required > input, textarea")
      .focus(function () {
        $(this).parent(".form_input").removeClass("error");
      })
      .blur(function () {
        var val = $(this).val();

        if (val == "") {
          $(this).parent(".form_input").addClass("error");
        }
      });

    $(".srvs_box").click(function () {
      if (!$(this).hasClass("selected")) {
        $(this).addClass("selected");
      } else {
        $(this).removeClass("selected");
      }
    });

    if ($(".range_set").length != 0) {
      var ui = -1;

      $(".range_set").slider({
        orientation: "horizontal",

        range: "min",

        value: 2,

        min: 1,

        max: 30,

        step: 1,

        slide: function (event, ui) {
          $("#getRange").text(ui.value);

          $("#budgetValue").val(ui.value);
        },
      });

      $("#getRange").text($(".range_set").slider("value"));

      $("#budgetValue").val(ui.value);
    }

    $("#submitProject").click(function () {
      var form = $("#projectForm"),
        input = form.find(".required > input, textarea"),
        inputs = form.find(".form_input input, textarea");

      input.each(function () {
        var val = $(this).val();

        if (val == "") {
          $(this).parent(".form_input").addClass("error");
        } else {
          $(this).parent(".form_input").removeClass("error");
        }
      });

      if (
        !$(".form_input").hasClass("error") &&
        $(".srvs_box.selected").length > 0
      ) {
        // $.ajax({
        //   type: "get",
        //   url: "inc/submit_project.php",
        //   data: form.serialize(),
        //   success: function (data) {
        //     console.log(data);
        //
        //     inputs.val('').text('');
        //   }
        //
        // });
      } else if ($(".srvs_box.selected").length == 0) {
        $(".srvs_block").addClass("error");
      }
    });

    $("#sendMessage").click(function () {
      var form = $("#contactForm"),
        input = form.find(".required > input, textarea"),
        inputs = form.find(".form_input input, textarea");

      input.each(function () {
        var val = $(this).val();

        if (val == "") {
          $(this).parent(".form_input").addClass("error");
        } else {
          $(this).parent(".form_input").removeClass("error");
        }
      });

      if (!$(".form_input").hasClass("error")) {
        // $.ajax({
        //   type: "get",
        //   url: "inc/send.php",
        //   data: form.serialize(),
        //   success: function (data) {
        //     console.log(data);
        //
        //     inputs.val('').text('');
        //   }
        //
        // });
      }
    });
  }

  Forms();
});
