import $ from 'jquery';
import 'jquery-ui-dist/jquery-ui';

/* 'use strict' should be at the top, but if linting is causing issues, ensure it's correct or move it to the top of the script. */

$(document).ready(function () {
    var body = $('body');
    var bodyParent = $('html');

    // Debugging output
    console.log('Document ready');

    /* page load as iframe */
    if (window.self !== window.top) {
        body.addClass('iframe');
    } else {
        body.removeClass('iframe');
    }

    /* menu open close */
    $('.menu-btn').on('click', function () {
        console.log('Menu button clicked');
        if (body.hasClass('menu-open')) {
            body.removeClass('menu-open');
            bodyParent.removeClass('menu-open');
        } else {
            body.addClass('menu-open');
            bodyParent.addClass('menu-open');
        }
        return false;
    });

    // Handle clicks outside of sidebar to close menu
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.sidebar').length && body.hasClass('menu-open')) {
            body.removeClass('menu-open');
            bodyParent.removeClass('menu-open');
        }
    });

    /* Filter button */
    $('.filter-btn').on('click', function () {
        console.log('Filter button clicked');
        if (body.hasClass('filter-open')) {
            body.removeClass('filter-open');
        } else {
            body.addClass('filter-open');
        }
        return false;
    });

    $('.filter-close').on('click', function () {
        if (body.hasClass('filter-open')) {
            body.removeClass('filter-open');
        }
    });

    /* menu style switch */
    $('#menu-pushcontent').on('change', function () {
        if ($(this).is(':checked')) {
            body.addClass('menu-push-content');
            body.removeClass('menu-overlay');
        }
        return false;
    });

    $('#menu-overlay').on('change', function () {
        if ($(this).is(':checked')) {
            body.removeClass('menu-push-content');
            body.addClass('menu-overlay');
        }
        return false;
    });

    /* back page navigation */
    $('.back-btn').on('click', function () {
        window.history.back();
        return false;
    });

    if ($('.footer').length > 0) {
        /** center button click toggle **/
        $('.centerbutton .nav-link').on('click', function () {
            $(this).toggleClass('active');
        });

        /* hide menu active */
        var centerbtnmenu = document.getElementById('menumodal');
        var centerbtn = document.getElementById('centermenubtn');

        if (centerbtnmenu) {
            centerbtnmenu.addEventListener('hide.bs.modal', function () {
                centerbtn.classList.remove('active');
            });
        }
    }

    /* scroll y limited container height on page  */
    var scrollyheight = $(window).height() - $('.header').outerHeight() - $('.footer-info').outerHeight() - 25;
    $('.scroll-y').height(scrollyheight);

    // Debugging output
    console.log('Scroll height set to:', scrollyheight);
});

$(window).on('load', function () {
    setTimeout(function () {
        $('.loader-wrap').fadeOut('slow');
    }, 1000);

    /* coverimg */
    $('.coverimg').each(function () {
        var imgpath = $(this).find('img');
        $(this).css('background-image', 'url(' + imgpath.attr('src') + ')');
        imgpath.hide();
    });

    /* url path on menu */
    var path = window.location.href; // the 'href' property of the DOM element is the absolute path
    $('.main-menu ul a').each(function () {
        if (this.href === path) {
            $('.main-menu ul a').removeClass('active');
            $(this).addClass('active');
        }
    });

    /* main container min height */
    $('main').css('min-height', $(window).height());

    if ($('.header.position-fixed').length > 0) {
        $('main').css('padding-top', $('.header').outerHeight() + 10);
    }
    if ($('.footer').length > 0) {
        $('main').css('padding-bottom', $('.footer').outerHeight() + 10);
    }
});

$(window).on('scroll', function () {
    /* scroll from top and add class */
    if ($(document).scrollTop() > 10) {
        $('.header.position-fixed').addClass('active');
    } else {
        $('.header.position-fixed').removeClass('active');
    }
});

$(window).on('resize', function () {
    /* main container min height */
    $('main').css('min-height', $(window).height());
});
