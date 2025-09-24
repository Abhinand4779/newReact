import React from 'react'

const NaavBar = () => {
  return (
   <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <a class="navbar-brand" href="#"><h1> Tasty Hub</h1></a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarText">
    <ul class="navbar-nav mr-auto">
      <li class="nav-item active">
        <a class="nav-link" href="#"><h3>Home</h3></a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#"><h3>Features</h3></a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#"><h3>Pricing</h3></a>
      </li>
    </ul>
  </div>
</nav>
  )
}

export default NaavBar
