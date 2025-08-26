document.title = document.title.replace(/\s*-\s*Jenkins$/, '')
   window.addEventListener('load', () => {
           let link = document.querySelector("link[rel~='icon']")
           link.href = 'http://localhost:8080//userContent/sopra-logo-nobg.png'
           //1tasks>2task>3taskLinkWrapper>4taskLink>5taskIcon & taskText
           const tasks = document.querySelector('#tasks')
           if(window.location.pathname === '/'){
                   tasks.children[0].querySelector('.task-link-text').textContent = 'New Task'
                  let task = document.createElement('div')
                  task.className = 'task'
                  let taskLinkWrapper = document.createElement('span')
                  taskLinkWrapper.className = 'task-link-wrapper'
                  let taskLink = document.createElement('a')
                  taskLink.classList.add('task-link')
                  taskLink.classList.add('task-link-no-confirm')
                  taskLink.href = 'manage/computer'
                  let taskIcon = document.createElement('span')
                  taskIcon.className = 'task-icon-link'
                  let taskText = document.createElement('span')
                  taskText.textContent = 'New Node'
                  taskText.className = 'task-link-text'
                  // SVG namespace
                  const SVG_NS = "http://www.w3.org/2000/svg";
                  // Create SVG element
                  const svg = document.createElementNS(SVG_NS, "svg");
                  svg.setAttribute("xmlns", SVG_NS);
                  svg.setAttribute("aria-hidden", "true");
                  svg.setAttribute("viewBox", "0 0 512 512");
                  svg.setAttribute("width", "24.75");   // adjust size as needed
                  svg.setAttribute("height", "24.75");
                  svg.style.verticalAlign = "middle";
                  // Create <path> element
                  const path = document.createElementNS(SVG_NS, "path");
                  path.setAttribute("d", "M256 112v288M400 256H112");
                  path.setAttribute("fill", "none");
                  path.setAttribute("stroke", "currentColor");
                  path.setAttribute("stroke-linecap", "round");
                  path.setAttribute("stroke-linejoin", "round");
                  path.setAttribute("stroke-width", "32");
                  // Append path to SVG
                  svg.appendChild(path);
                  tasks.appendChild(task) //1
                  task.appendChild(taskLinkWrapper)
                  taskLinkWrapper.appendChild(taskLink)
                  taskLink.appendChild(taskIcon)
                  taskLink.appendChild(taskText)
                  taskIcon.appendChild(svg)
                  const second = tasks.children[1];
                  const seventh = tasks.children[6];
                  const afterSecond = second.nextSibling;
                  tasks.insertBefore(seventh, second);
                  tasks.insertBefore(second, afterSecond);
          }
  })
