var controller = new ScrollMagic.Controller();

// 1回目
var tf1 = $("#topftr"),
  tf2 = $("#topftrglnv"),
  tf3 = $(".glnv li"),


  tween = new TimelineMax()
  .to(tf1, 0.3, {
    opacity: 0,
    bottom: -10,
    ease: SlowMo.easeInOut
  })
  .to(tf1, 0.3, {
    visibility: 'hidden'
  })
  .from(tf2, 0.3, {
    opacity: 0,
    bottom: -10,
    ease: SlowMo.easeInOut
  })
  .staggerFrom(tf3, 0.3, {
    opacity: 0,
    left: -10,
    ease: Power1.easeOut
  }, 0.1, "+=0.1")



var scene1 = new ScrollMagic.Scene({
    triggerElement: "#trigger1",

  })

  .setTween(tween)
  //.addIndicators({name: "1 (duration: 0)"}) 
  .addTo(controller);



// 2回目

tween = new TimelineMax({
    repeat: -1
  })
  .addLabel("mov")
  .from('.mov1', 0.4, {
    opacity: 0,
    top: -10,
    ease: SlowMo.easeInOut
  }, "mov")
  .from('.mov2', 0.4, {
    opacity: 0,
    bottom: -10,
    ease: SlowMo.easeInOut
  }, "mov")
  .from('.mov3', 0.3, {
    opacity: 0,
    right: -20,
    ease: Back.easeOut.config(2.7)
  }, "back")
  .from('.mov1', 0.4, {
    left: 5,
    ease: Elastic.easeOut.config(1, 0.3)
  }, "back")
  .from('.mov2', 0.4, {
    left: 5,
    ease: Elastic.easeOut.config(1, 0.3)
  }, "back")
  .to('.mov1,.mov2,.mov3', 1, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "+=1")

  .from('.movlogo', 0.3, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "-=2")
  .to('.movlogo', 5, {
    opacity: 1,
    ease: SlowMo.easeInOut
  })
  .to('.movlogo', 0.2, {
    opacity: 0,
    ease: SlowMo.easeInOut
  })



var scene12 = new ScrollMagic.Scene({
    triggerElement: "#trigger2",
    reverse: false

  })

  .setTween(tween)
  //.addIndicators({name: "2 (duration: 0)"}) 
  .addTo(controller);



// 3回目

tween = new TimelineMax()
  .to('.portalbnr', 0.5, {
    scale: 0.8,
    ease: SlowMo.easeInOut
  }, "scl")
  .to('.portalbnr', 0.5, {
    left: -17
  }, "scl")
  .to('.portalbnr', 0.5, {
    top: -16
  }, "scl")
  .to('.youtubebnr', 0.5, {
    scale: 0.9,
    right: -5
  }, "scl")
  .from('.pagetopact', 0.5, {
    opacity: 0
  }, "scl")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger3"


  })

  .setTween(tween)
  //.addIndicators({name: "3 (duration: 0)"}) 
  .addTo(controller);


// 4回目

tween = new TimelineMax()
  .fromTo('.bkobi', 0.5, {
    width: '0',
    ease: SlowMo.easeInOut
  }, {
    width: '100%',
    ease: SlowMo.easeInOut
  })
  .staggerFrom('.bnrlist li', 0.5, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  }, 0.1, '-=0.1')



var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger4",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "4 (duration: 0)"}) 
  .addTo(controller);


// 5回目

tween = new TimelineMax()
  .from('.sec2_about_copy', 0.5, {
    opacity: 0,
    top: -10,
    ease: SlowMo.easeInOut
  })
  .staggerFrom('.copy1 span', .2, {
    opacity: 0,
    left: "-=30",
    repeat: 0,
    delay: .1,
    ease: Expo.easeOut
  }, .03, "-=0.5")
  //.from('.sec2_about_haohmaru',0.2, {opacity:0,left:139,ease: SlowMo.easeInOut},"-=0.5")
  .staggerFrom('.copy2 span', 0.5, {
    opacity: 0,
    top: "+=10",
    repeat: 0,
    delay: .08,
    ease: SlowMo.easeInOut
  }, .05, "-=0.7")


  .from('.sec2_about_introback', 0.5, {
    opacity: 0,
    ease: Back.easeOut.config(0.4)
  })
  .from('.sec2_about_hanko', 0.1, {
    opacity: 0,
    scale: 1.1,
    ease: Back.easeOut.config(0.4)
  }, "-=0.7")
  .from('.sec2_about_tit', 0.5, {
    opacity: 0,
    left: -10,
    ease: Back.easeOut.config(0.4)
  }, "-=0.5")
  .from('.sec2_about_subtit', 0.5, {
    opacity: 0,
    left: -10,
    ease: Back.easeOut.config(0.4)
  }, "-=0.4")
  .from('.sec2_about_lead', 0.5, {
    opacity: 0,
    left: -10,
    ease: Back.easeOut.config(0.4)
  }, "-=0.3")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger5",
   reverse: false



  })

  .setTween(tween)
 //.addIndicators({name: "5 (duration: 0)"}) 
  .addTo(controller);




// 6回目

tween = new TimelineMax()
  .fromTo('.bkobi2', 0.5, {
    width: '0',
    ease: SlowMo.easeInOut
  }, {
    width: '100%',
    ease: SlowMo.easeInOut
  })
  .staggerFrom('.serieslist li', .2, {
    opacity: 0,
    left: "-=10",
    repeat: 0,
    delay: .5,
    ease: Power1.easeOut
  }, .02, "-=0.5")



var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger6",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "6 (duration: 0)"}) 
  .addTo(controller);

// 7回目

tween = new TimelineMax()
  .from('.charatit', .5, {
    opacity: 0
  }, "-=0.2")
  .from('.characopy', .5, {
    opacity: 0
  }, "-=0.2")
  .from('.charasp', .5, {
    opacity: 0
  }, "-=0.2")
  .staggerFrom('.sec3_charawrp span', .2, {
    opacity: 0,
    left: "-=30",
    repeat: 0,
    delay: .5,
    ease: Power1.easeOut,
    cycle: {
      x: [-100, 300, -400, 200]
    }
  }, .02, "-=1.3")
  .from('.sec3_charashadow', .5, {
    opacity: 0
  }, "-=0.2")
  .from('.sec3_charanamewrp', .5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "-=0.1")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger7",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "7 (duration: 0)"}) 
  .addTo(controller);


// 8回目

tween = new TimelineMax()
  .from('.newcharatit', .5, {
    opacity: 0
  }, "-=0.2")
  .from('.newcharacopy', .5, {
    opacity: 0
  }, "-=0.2")
  .from('.charasp2', .5, {
    opacity: 0
  }, "-=0.2")
  .staggerFrom('.sec3_charawrp2 span', .2, {
    opacity: 0,
    left: "-=30",
    repeat: 0,
    delay: .5,
    ease: Power1.easeOut,
    cycle: {
      x: [-100, 300, -400, 200]
    }
  }, .02, "-=0.5")
  .from('.sec3_charashadow_new', .5, {
    opacity: 0
  }, "-=0.2")
  .from('.sec3_charanamewrp_new', .5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "-=0.1")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger8",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "8 (duration: 0)"}) 
  .addTo(controller);


// 9回目

tween = new TimelineMax()
  .fromTo('.bkobi3', 0.5, {
    width: '0',
    ease: SlowMo.easeInOut
  }, {
    width: '100%',
    ease: SlowMo.easeInOut
  })
  .staggerFrom('.stagelist li', .2, {
    opacity: 0,
    left: "-=10",
    repeat: 0,
    delay: .5,
    ease: Power1.easeOut
  }, .02, "-=0.5")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger9",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "9 (duration: 0)"}) 
  .addTo(controller);


// 10回目

tween = new TimelineMax()
  .from('.sec4_tit', 0.5, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  })
  .from('#midvideo', 0.5, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  }, "-=0.1")
  .from('.csslidesp', 0.1, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  }, "-=0.2")
  .from('.sec4_textarea', 0.5, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  }, "-=0.1")
  .from('.sec4_leftinfocopy', 0.1, {
    opacity: 0,
    scale: 1.8,
    ease: SlowMo.easeInOut
  }, "-=1")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger10",
    reverse: false

  })

  .setTween(tween)
  //.addIndicators({name: "10 (duration: 0)"}) 
  .addTo(controller);


// 10.1回目

tween = new TimelineMax()
  .to('#topftrglnv', 0.5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  })
  .to('.portalbnr', 0.5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  })




var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger20",


  })

  .setTween(tween)
  //.addIndicators({name: "20 (duration: 0)"}) 
  .addTo(controller);