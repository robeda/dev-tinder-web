const Usercard = ({user}) => {
    const {_id,firstName, lastName, photoUrl, age, gender,about} = user;
    return (
        <>
        <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={photoUrl}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{firstName} {lastName}</h2>
    {age && gender && <p>{age + ","+ gender}</p>}
    <p>{about}</p>
    <div className="card-actions justify-center my-4">
      <button className="btn btn-primary">Ingore</button>
      <button className="btn btn-secondary">Interested</button>
    </div>
  </div>
</div>
        </>
    )
}
export default Usercard;