let pets = [];

function addPet() {
  const petName = prompt(`Enter your pet's name: `);
  if (petName === null || petName === '') {
    alert('Please enter a valid pet name!');
    return;
  }
  const petType = prompt(`Enter your pet's Type: `);
  if (petType === null || petType === '') {
    alert('Please enter a valid pet Type!');
    return;
  }
  const petAge = parseInt(prompt(`Enter your pet's age(in Number form): `));
  if (isNaN(petAge) || petAge === null || petAge === '') {
    alert('Please enter a valid pet age!');
    return;
  }
  const pet = {
    petName: petName,
    petType: petType,
    petAge: petAge,
  };
  pets.push(pet);
  alert('Pet added!');
}

function viewPets() {
  if (pets.length === 0) {
    alert("Your Pet's list is empty!!!");
    return;
  }
  let petList = `your pets data: \n`;
  for (const pet of pets) {
    petList += `Pet name: ${pet.petName}(${pet.petType}) - ${pet.petAge} years old\n`;
  }
  alert(petList);
}
