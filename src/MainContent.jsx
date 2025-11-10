function MainContent() {
  return (
    <div className="container">
      <h2 className="title">What You’ll Learn</h2>
      <p className="desc">
        React is a popular JavaScript library for building dynamic user
        interfaces. In this course, you’ll learn the basics of components,
        props, state, and hooks.
      </p>

      <ul className="menu">
        <li>Creating and using components</li>
        <li>Managing data with props and state</li>
        <li>Handling user events</li>
        <li>Using hooks like useState and useEffect</li>
        <li>Styling React apps</li>
      </ul>

      <button className="btn">Start Learning</button>
    </div>
  );
}
export default MainContent;
