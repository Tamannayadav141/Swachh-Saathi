# 🧹 Swachh Saathi

*Swachh Saathi* is a map-based digital cleanliness complaint management system developed to support the *Swachh Bharat Mission*. The application allows users to report sanitation-related issues by selecting live locations on a map, uploading images, and providing issue descriptions.

## 🛠 Technologies Used

### Frontend
- HTML  
- CSS  
- JavaScript  

### Map Integration
- *Leaflet.js*

### Backend
- Django (planned for future implementation)

### Database
- LocalStorage (currently used)  
- SQLite (planned)
  
## ✨ Novelty of the Project

- 📍 *Map-based complaint registration*
- 🖼 Image upload with description and address
- 🚀 *AutoFly Feature* to zoom into complaint location
- 🤝 Encourages digital citizen participation under Swachh Bharat Mission
- 
🔐 Application Workflow

### ⿡ User Authentication
- Users can *Sign Up* and *Log In* using authentication pages.

### ⿢ Dashboard Page
- Displayed after successful login.
- Contains a *“Post a Complaint”* button.

### ⿣ Complaint Type Selection
Users can choose complaint categories such as:
- Garbage Dump
- Garbage Vehicle Not Arrived
- Sweeping Not Done
- Dustbins Not Cleaned
- Removal of Dead Animals

### ⿤ Complaint Form Page
Users can:
- Upload an image or file related to the issue
- Enter a short description
- Select the exact location on the map

### ⿥ Map Visualization (AutoFly Feature)
- All complaints are listed in the *Complaints Section*.
- Clicking on a complaint automatically *flies (zooms)* the map to the registered location.

