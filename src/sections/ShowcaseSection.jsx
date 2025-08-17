import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const edifyRef = useRef(null);
  const AbitalkRef = useRef(null);
  const EdPressRef = useRef(null);
  const EdgramRef = useRef(null);
  const AiBazaarRef = useRef(null);
  const ChatWardRef = useRef(null);
  const AbinAiRef = useRef(null);
  

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [edifyRef.current, AbitalkRef.current, EdPressRef.current,EdgramRef.current, AiBazaarRef.current ,ChatWardRef.current,AbinAiRef.current  ];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={edifyRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/project1.png" alt="edify" />
            </div>
            <div className="text-content ">
              <h2>
                 Edify — A Social, Real-Time Music Streaming App Like Spotify
                 <br/>
                 <br/>
                 <a
      href="https://realtime-spotify-clone-r04c.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website-Edify
    </a>
              </h2>
              <p className="text-white-50 md:text-xl">
               Built with the MERN Stack, Edify lets you chat,  and see what friends are listening to — all in one sleek, responsive app.


              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={AbitalkRef}>
              <div className="image-wrapper bg-[#FFEFDB]">
                <img
                  src="/images/project2.png"
                  alt="Abitalk – Real-Time Chat & Video Call App"
                />
              </div>
              <h2>Abitalk – Real-Time Chat & Video Call App
                              <br/>
                 <br/>
                 <a
      href="https://abitalk-chatapp.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website-Abitalk
    </a>
              </h2>
            </div>

            <div className="project" ref={EdPressRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project3.png" alt="EdPress" />
              </div>
              <h2>EdPress – An AI-Powered Full-Stack Blogging Platform!
                <br/>
                 <br/>
                 <a
      href="https://edpress-a2lm.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website-EdPress 
    </a>
              </h2>
            </div>


            <div className="project" ref={EdgramRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project4.png" alt="Edgram" />
              </div>
              <h2>Edgram –is a full-featured social media app with reels, stories, real-time chat, and more — all in one sleek, responsive platform.

                <br/>
                 <br/>
                 <a
      href="https://edgram.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website-Edgram 
    </a>
              </h2>
            </div>


            <div className="project" ref={AiBazaarRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project5.png" alt="AiBazaar" />
              </div>
              <h2>AI Bazaar - is a full-featured e-commerce platform with AI-powered recommendations, secure payments, real-time stock updates, and more — all in one sleek, responsive experience.


                <br/>
                 <br/>
                 <a
      href="https://ai-bazaar.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website-AI Bazaar 
    </a>
              </h2>
            </div>



            <div className="project" ref={ChatWardRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project6.png" alt="ChatWard" />
              </div>
              <h2> ChatWard is a real-time chat app with authentication, online status, and sleek UI — all in one smooth experience.



                <br/>
                 <br/>
                 <a
      href="https://chatward.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website- ChatWard
    </a>
              </h2>
            </div>


            <div className="project" ref={AbinAiRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project7.png" alt="AbinAi" />
              </div>
              <h2> AbinAi is a JARVIS-style virtual assistant with voice interaction, smart AI replies, and full customization — all in one sleek, responsive app.

                <br/>
                 <br/>
                 <a
      href="https://abinai.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 "
    >
       -Visit Website- AbinAi 
    </a>
              </h2>
            </div>


           
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
