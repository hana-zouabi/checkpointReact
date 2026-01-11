import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Jean Dupont",
        bio: "Développeur passionné par React",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Développeur Web",
      },
      show: false,
      timeElapsed: 0,
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({
        timeElapsed: this.state.timeElapsed + 1,
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const { person, show, timeElapsed } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {show ? "Cacher le profil" : "Afficher le profil"}
        </button>

        <p>Temps écoulé depuis le montage : {timeElapsed} secondes</p>

        {show && (
          <div>
            <img src={person.imgSrc} alt="profile" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}
      </div>
    );
  }
}

export default App;
