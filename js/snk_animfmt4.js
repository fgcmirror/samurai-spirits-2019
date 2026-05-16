var controller = new ScrollMagic.Controller();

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
    triggerElement: "#trigger12",
    reverse: false

  })

  .setTween(tween)
  //.addIndicators({name: "12 (duration: 0)"}) 
  .addTo(controller);



// 3回目

tween = new TimelineMax()
  .from('.pagetopact', 0.5, {
    opacity: 0
  }, "scl")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger13",


  })

  .setTween(tween)
  //.addIndicators({name: "13 (duration: 0)"}) 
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

  .to('.sec6_charaindexbar_all', 0.5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "-=1")
  .to('.sec6_charaindexbar', 0.5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "-=1")
  .to('.sec6_charaindexbar_r', 0.5, {
    opacity: 0,
    ease: SlowMo.easeInOut
  }, "-=1")


var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger20",


  })

  .setTween(tween)
  //.addIndicators({name: "20 (duration: 0)"}) 
  .addTo(controller);