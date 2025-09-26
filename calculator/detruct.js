function showDetails(name, age, ...hobbies)
 {
  console.log(`Name: ${name} `);
  console.log(`Age: ${age}`);
  console.log(`Hobbies: ${hobbies.join(", ")}`);
}

showDetails("Karthik", 28, "Reading", "Gaming", "Traveling");