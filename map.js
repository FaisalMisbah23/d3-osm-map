const width = 800;
const height = 500;

const svg = d3.select("#map").append("svg").attr("width", width).attr("height", height);

const projection = d3.geoMercator().scale(120000).center([74.3587, 31.5204]).translate([width / 2, height / 2]); // Lahore, Pakistan

const path = d3.geoPath().projection(projection);

d3.json("data/roads.geojson")
    .then(data => {
        svg.selectAll("path")
            .data(data.features)
            .enter()
            .append("path")
            .attr("d", path)
            .attr("stroke", "black")
            .attr("fill", "none");
    })
    .catch(error => {
        console.error("Error loading roads data:", error);
    });

const tooltip = d3.select("body")
    .append("div")
    .style("position", "absolute")
    .style("background", "white")
    .style("padding", "5px")
    .style("border", "1px solid black")
    .style("border-radius", "5px")
    .style("pointer-events", "none")
    .style("opacity", 0);

d3.json("data/busstops.geojson")
    .then(data => {
        svg.selectAll("circle")
            .data(data.features)
            .enter()
            .append("circle")
            .attr("cx", d => projection(d.geometry.coordinates)[0])
            .attr("cy", d => projection(d.geometry.coordinates)[1])
            .attr("r", 5)
            .attr("fill", "red")
            .on("mouseover", function(event, d) {
                tooltip.transition().duration(200).style("opacity", 0.9);
                tooltip.html(`Bus Stop: ${d.properties.name}`)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            })
            .on("mousemove", function(event) {
                tooltip.style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            })
            .on("mouseout", function() {
                tooltip.transition().duration(500).style("opacity", 0);
            });
    })
    .catch(error => {
        console.error("Error loading bus stops data:", error);
    });

const zoom = d3.zoom()
    .on("zoom", function(event) {
        svg.selectAll("path, circle").attr("transform", event.transform);
    });

svg.call(zoom);