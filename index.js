let usrn=document.getElementById("username");
let searchBtne=document.getElementById("searchBtn");
let myp=document.getElementById("message");
let reposs=document.getElementById("repos");
let profileLink=document.getElementById("profileLink");
let profileCard=document.getElementById("profileCard");
let followers=document.getElementById("followers");
let following=document.getElementById("following");
let name=document.getElementById("name");
 let bio=document.getElementById("bio");
 let loc=document.getElementById("location");
let company=document.getElementById("company");
let joined=document.getElementById("joined");
let avatar=document.getElementById("avatar");
let githubBtn=document.getElementById("githubBtn");



async function getProfile() {

       let username=usrn.value.trim();

       try{
            if (!username) {
                throw new Error("Please enter a GitHub username");
            }

          myp.textContent = "Loading...";
          myp.style.color="white";
          profileCard.style.display = "none";

         let response=await fetch(`https://github-finder-backend-1sxz.onrender.com/getPro/${username}`);

           if (!response.ok) {
               if (response.status === 404) {
                  throw new Error("GitHub user not found");
            }

               throw new Error("Something went wrong. Please try again");
           }

        

        let data= await response.json();

        console.log(data.url);
        
        
        
         profileLink.textContent=data.html_url;
         profileLink.setAttribute("href",data.html_url);

        //  console.log(data.url);


        followers.textContent=data.followers;
        following.textContent=data.following;
        reposs.textContent=data.public_repos;
        name.textContent=data.name;
        bio.textContent=data.bio;

        company.textContent=data.company;
        loc.textContent=data.location;
        joined.textContent=data.created_at;
        avatar.setAttribute("src",data.avatar_url);
        githubBtn.setAttribute("href",data.html_url);

        profileCard.style.display="block";
        myp.textContent = "";

        console.log(
         data
        );
        
    }catch (e) {

        myp.textContent = e.message;
        myp.style.color="red";
        console.error(e);
    }
}

    
   usrn.addEventListener('keydown',(event)=>{
     if(event.key==='Enter'){
        getProfile();
     }
    }
   )

