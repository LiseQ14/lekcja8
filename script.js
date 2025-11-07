$(document).ready(function() {
    console.log("siema")
    $("p").each(function(i, obj) {
        obj.style.color = "blue"
    })

    $("#naglowek1").css("color", "red")

    $(".lista").css("background", "orange")
})

