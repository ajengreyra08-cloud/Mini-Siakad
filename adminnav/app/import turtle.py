import turtle 

def DrawFlower(radius,pedals):
  """
  Draws a flower using arcs of a circle with Turtle graphics.
  The length of the pedal is 0.5 * pi * radius. The second argument
  specifies the number of pedals to be drawn.
  """
    
  for p in range(pedals):
        
    # Draws a flower pedal
    turtle.circle(radius,90)
    turtle.left(90)
    turtle.circle(radius,90)
    turtle.left(90)
        
    # Rotates the turtle 
    turtle.left(360/pedals)

DrawFlower(100, 15)