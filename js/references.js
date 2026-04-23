// Array of different texts
const texts = [
    " I have worked with WHALEY for year and a half and my company Pabau has benefited in multiple aspects.  They were working on DevOps transformation and we witnessed "+
      " remarkable improvements in our system’s application and infrastructure. Their expertise improved our system scalability self-healing capabilities and signifcantly accelerated our release cycles. I am impressed " + 
      " by the professionalism and commitment of their team. I am pleased to recommend WHALEY as a reliable partner for businesses seeking to enhance their technological solutions. ",

      "We worked in partnership with WHALEY on a project and we had a huge success. Their team is very proactive and knowledgeable and together we managed to exceed "+
      "the client’s expectations. WHALEY’s team revolutionized the development workflows on Google Cloud resulting with sustained cost savings. Their customer" +
      "experience is something out of the ordinary, we defiantly plan WHALEY as a partner in our future projects",
    
      " WHALEY has been a game-changer for us at Podium Tour Operator. Their implementation of the OpenShift in frastructure was smooth, providing us with a modern" +
      " operational model. The training they conducted to our staff ensured a smooth transition. We benefited with faster release cycle and workflow improvements" +
      " which led to significant cost reductions long term. I highly recommend WHALEY for their expertise, professionalism and commitment to delivering results.",

      "We partnered with WHALEY on a project and the experience was outstanding. Thanks to their DevOps team the system of the client now operates with heightened efficiency and faster" + 
      "release cycles. They are very professional and their tailor-made approach to every project makes a huge difference. We look forward to continue our collaboration with WHALEY in the future as our partner in cloud native consulting",
     
    ];

    const autors = [
      "William Brandham, <i id=\"will\" class=\"fab fa-linkedin\"></i> <br/> Founder & CEO at Pabau",
      "Damjan Gjurovski, <i id=\"dam\" class=\"fab fa-linkedin\"></i> <br/> Head of Technology at Posedio",
      "Jane Nikolov, <i id=\"jan\" class=\"fab fa-linkedin\"></i> <br/> Executive at Podium Tour Operator",
      "Filip Petrovski, <i id=\"jan\" class=\"fab fa-linkedin\"></i>  <br/>Co-Founder & CEO at Data Masters"
      
    ];

    const images =[
       "./assets/img/comments/William.jpg",
       "./assets/img/comments/Dame.jpg",
       "./assets/img/comments/Jane.jpg",
       "./assets/img/comments/filip.jpg"
     
    ];
  
    // Get the paragraph element
    const textElement = document.getElementById("text1");
    const textElement2 = document.getElementById("text2");
    const imgElement = document.getElementById("author-img");

    let index = 0;
  
    // Function to change text with animation
    function changeTextWithAnimation() {
   

    const updateContent = () => {
        // Fade out content
        textElement.style.opacity = 0;
        textElement2.style.opacity = 0;
        imgElement.style.opacity = 0;

        // After a short delay, update the content and fade it in
        setTimeout(() => {
            textElement.innerHTML = texts[index];
            textElement2.innerHTML = autors[index];
            imgElement.src = images[index];

            textElement.style.opacity = 1;
            textElement2.style.opacity = 1;
            imgElement.style.opacity = 1;
        }, 500); // This delay should match the CSS transition time
    };

    // Update content every 10 seconds
    /*const intervalId = setInterval(() => {
        index = (index + 1) % texts.length;
        updateContent();
    }, 10000);*/

    // Function to change content based on button click
    const changeContent = (direction) => {
        if (direction === 'left') {
            index = index - 1 < 0 ? texts.length - 1 : index - 1;
        } else {
            index = (index + 1) % texts.length;
        }
        updateContent();
    };

    // Event listeners for buttons
    document.getElementById("left").addEventListener("click", () => changeContent('left'));
    document.getElementById("right").addEventListener("click", () => changeContent('right'));

    // Initial content update
    updateContent();

    return () => clearInterval(intervalId); // Cleanup function to clear interval
}
  
    // Call the function to start the animation
    changeTextWithAnimation();

 
    document.getElementById("text2").addEventListener("click", function(){
        if(index ==0){
            window.open('https://www.linkedin.com/in/william-brandham-93483a3a/?originalSubdomain=uk', "_blank");
        }
        if(index ==1){
            window.open('https://www.linkedin.com/search/results/all/?fetchDeterministicClustersOnly=true&heroEntityKey=urn%3Ali%3Afsd_profile%3AACoAADR-XHoBbBzGFP3QwIsCyzj8pREjLD5oBaQ&keywords=damjan%20gjurovski&origin=RICH_QUERY_SUGGESTION&position=1&searchId=e613d3f4-33ba-476f-a2c7-5339aaddce49&sid=QFn&spellCorrectionEnabled=false', "_blank");
        }
        if(index ==2){
            window.open('https://www.linkedin.com/in/jane-nikolov-2a5279263/', "_blank");
        }
        if(index ==3){
            window.open('https://www.linkedin.com/in/fpetrovski/', "_blank");
        }
        
    });
    