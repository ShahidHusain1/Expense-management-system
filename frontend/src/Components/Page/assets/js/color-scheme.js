import $ from 'jquery';
import 'jquery-ui-dist/jquery-ui';

$(document).ready(function () {
    var html = $('html');
    var body = $('body');

    /* Create cookie */
    function setCookie(cname, cvalue, exdays) {
        const d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        let expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; SameSite=None; Secure";
    }

    function getCookie(cname) {
        let name = cname + "=";
        let ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) == 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    }

    /* Apply layout mode */
    function applyLayoutMode() {
        const layoutMode = getCookie("fwalayoutmode");
        if (layoutMode === 'dark-mode') {
            $('#btn-layout-modes-light').prop('checked', false);
            $('#btn-layout-modes-dark').prop('checked', true);
            $('#darkmodeswitch').prop('checked', true);
            html.addClass('dark-mode');
        } else {
            $('#btn-layout-modes-light').prop('checked', true);
            $('#btn-layout-modes-dark').prop('checked', false);
            $('#darkmodeswitch').prop('checked', false);
            html.removeClass('dark-mode');
        }
    }
    applyLayoutMode();

    $('#btn-layout-modes-light').on('click', function () {
        if ($(this).is(':checked')) {
            setCookie('fwalayoutmode', 'light-mode', 1);
            html.removeClass('dark-mode');
        }
    });

    $('#btn-layout-modes-dark').on('click', function () {
        if ($(this).is(':checked')) {
            setCookie('fwalayoutmode', 'dark-mode', 1);
            html.addClass('dark-mode');
        }
    });

    $('#darkmodeswitch').on('change', function () {
        if ($(this).is(':checked')) {
            setCookie('fwalayoutmode', 'dark-mode', 1);
            html.addClass('dark-mode');
        } else {
            setCookie('fwalayoutmode', 'light-mode', 1);
            html.removeClass('dark-mode');
        }
    });

    /* Apply direction mode */
    function applyDirectionMode() {
        const directionMode = getCookie('fwadirectionmode');
        if (directionMode === 'rtl') {
            $('#btn-ltr').prop('checked', false);
            $('#btn-rtl').prop('checked', true);
            body.addClass('rtl');
            $('.bi-chevron-right').addClass('bi-chevron-left').removeClass('bi-chevron-right');
            $('.bi-arrow-right').addClass('bi-arrow-left').removeClass('bi-arrow-right');
        } else {
            $('#btn-ltr').prop('checked', true);
            $('#btn-rtl').prop('checked', false);
            body.removeClass('rtl');
            $('.bi-chevron-left').addClass('bi-chevron-right').removeClass('bi-chevron-left');
            $('.bi-arrow-left').addClass('bi-arrow-right').removeClass('bi-arrow-left');
        }
    }
    applyDirectionMode();

    $('#btn-ltr').on('click', function () {
        if ($(this).is(':checked')) {
            setCookie('fwadirectionmode', 'ltr', 1);
            body.removeClass('rtl');
        }
    });

    $('#btn-rtl').on('click', function () {
        if ($(this).is(':checked')) {
            setCookie('fwadirectionmode', 'rtl', 1);
            body.addClass('rtl');
        }
    });

    /* Apply color style */
    function applyColorStyle() {
        const currentStyle = getCookie("fwasetstylesheet");
        if (currentStyle) {
            $('body').removeClass(function (index, className) {
                return (className.match(/(^|\s)color-style-\S+/g) || []).join(' ');
            }).addClass(currentStyle);
            $('input[name="color-scheme"]').each(function () {
                if ($(this).attr('data-title') === currentStyle) {
                    $(this).prop("checked", true);
                }
            });
        }
    }
    applyColorStyle();

    $('input[name="color-scheme"]').on('click', function () {
        var setstyle = $(this).attr('data-title');
        if (setstyle) {
            $('body').removeClass(function (index, className) {
                return (className.match(/(^|\s)color-style-\S+/g) || []).join(' ');
            }).addClass(setstyle);
            setCookie('fwasetstylesheet', setstyle, 1);
        }
    });

    /* Apply background image */
    function applyBackgroundImage() {
        const imagePath = getCookie("fwasetimagepath");
        if (imagePath) {
            $('main').removeClass(function (index, className) {
                return (className.match(/(^|\s)background-\S+/g) || []).join(' ');
            }).addClass(imagePath);
            $('input[name="background-select"]').each(function () {
                if ($(this).attr('data-src') === imagePath) {
                    $(this).prop("checked", true);
                }
            });
        }
    }
    applyBackgroundImage();

    $('input[name="background-select"]').on('click', function () {
        var setimage = $(this).attr('data-src');
        if (setimage) {
            $('main').removeClass(function (index, className) {
                return (className.match(/(^|\s)background-\S+/g) || []).join(' ');
            }).addClass(setimage);
            setCookie('fwasetimagepath', setimage, 1);
        }
    });

    /* Apply sidebar type */
    function applySidebarType() {
        const menuType = getCookie("fwasetmenu");
        if (menuType) {
            $('.sidebar-wrap').removeClass(function (index, className) {
                return (className.match(/(^|\s)sidebar-\S+/g) || []).join(' ');
            }).addClass('sidebar-' + menuType);
            $('input[name="menu-select"]').each(function () {
                if ($(this).attr('data-title') === menuType) {
                    $(this).prop("checked", true);
                }
            });
        }
    }
    applySidebarType();

    $('input[name="menu-select"]').on('click', function () {
        var fwasetmenustyle = $(this).attr('data-title');
        if (fwasetmenustyle) {
            $('.sidebar-wrap').removeClass(function (index, className) {
                return (className.match(/(^|\s)sidebar-\S+/g) || []).join(' ');
            }).addClass('sidebar-' + fwasetmenustyle);
            setCookie('fwasetmenu', fwasetmenustyle, 1);
        }
    });
});
