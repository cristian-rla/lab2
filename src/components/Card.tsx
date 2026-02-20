export const Card = ({id, name, sprites =[]}:{id:number, name:string, sprites:string[]|[]}) => {
  return (
    <section>
      <h2 className='text-capitalize'>
        #{id} - {name}
      </h2>
      <div>
        {sprites.map(sprite => (
            <img src= {sprite} key = {sprite} alt={name}></img>
        ))}
      </div>
    </section>
  )
}
