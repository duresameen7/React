
export const Welcome = () => {
    const name = "Hello";
    function displayName() {
        return name;
    }

    return (
        <> 
{/*<h1> Welcome to {name} </h1>*/}
        <h1> Welcome to {displayName()} </h1>
        <p> Lorem ipsum dolor sit amet consectetur, adipisicing elit. In, tempore minus enim quae vero sunt est, quisquam ipsum autem incidunt magni ipsa rem ratione omnis odio ea optio nulla quidem doloremque eveniet ab? Nam magni aspernatur ipsum repellendus, voluptates fugiat impedit, nulla libero quidem maiores praesentium. Magnam placeat animi nostrum.
        </p>
        </>
        


    );
};