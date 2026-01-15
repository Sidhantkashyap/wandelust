
const express = require("express");
const app = express()
const mongoose =require("mongoose");
const Listing = require("./models/listing");
const path = require("path");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const ejsMate = require("ejs-mate");

const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

main()
.then(()=>{
    console.log("connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


app.get('/', (req, res) => {
  res.send('Hello World')
})

// Index Route
app.get('/listings',async (req, res) => {
  const allListings =  await Listing.find({});
  res.render("listings/index.ejs",{allListings})  ;
});

// New route
app.get('/listings/new',async (req, res) => {
  res.render("listings/new.ejs");
});

// show Route
app.get('/listings/:id',async (req, res) => {
    let {id} =req.params;
  const listing =  await Listing.findById(id);
  res.render("listings/show.ejs",{listing})  ;
});

// Create Route
app.post("/listings",async(req,res,next)=>{
    // let {title,description,image,price,countey,location} =req.body;
    try{
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
    }catch(err){
      next(err);
    }
});

// Edit Route
app.get("/listings/:id/edit",async(req,res)=>{
    let {id} =req.params;
  const listing =  await Listing.findById(id);
  res.render("listings/edit.ejs",{listing});

})

//update route
 app.put("/listings/:id",async(req, res)=>{
    let { id } =req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
   res. redirect(`/listings/${id}`);
 });

//  Delete route
app.delete("/listings/:id",async(req, res)=>{
    let{id} =req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");

});

app.use((err,req,res,next)=>{
  res.send("something went wrong !")
})





app.listen(8080, () => {
  console.log('Server is running on http://localhost:8080')
})