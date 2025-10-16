


window.onload = function() {



  let pronoun = ['she', 'my', 'your', 'the', 'our'];
  let adj = ['wise', 'spooky', 'crazy', 'brave', 'beautiful'];
  let noun = ['tequila', 'monkey', 'door', 'Ronaldo', 'moon'];
  let extensions = ['.com', '.net'];




  for (let p = 0; p < pronoun.length; p++) {
    for (let a = 0; a < adj.length; a++) {
      for (let n = 0; n < noun.length; n++) {
        for (let e = 0; e < extensions.length; e++) {
          console.log(pronoun[p] + adj[a] + noun[n] + extensions[e]);
        }
      }
    }
  }
};