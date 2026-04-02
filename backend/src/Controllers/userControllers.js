class User {
  constructor(username) {
    this.username = username;
    console.log(this.username);
    
  }

  showme = () => {
    console.log(this.username);
  };

  static message = () => {
    console.log("hey everyone");
    
  }
}

const employee = new User("mano");
employee.showme();

User.message();