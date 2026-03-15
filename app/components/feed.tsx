import styles from './feed.module.css'
import Post from './post'
import Stories from './stories'

export default function Feed (){


    const posts = [
        {
            user : {
                name : 'Zeehao',
                img: '/user.png'
            },
            time: '10m ago',
            image: "/post.png",
            likes: 400,
            shares: 132,
            content: <h4>Throwback to my time in Australia. Beautiful Times. <br/><br/> <span>#takemeback #throwbackthursday </span></h4>
        },
        {
            user : {
                name : 'Zeehao',
                img: '/user.png'
            },
            time: '10m ago',
            image: "/post.png",
            likes: 400,
            shares: 132,
            content: <h4>Throwback to my time in Australia. Beautiful Times. <br/><br/> <span>#takemeback #throwbackthursday </span></h4>
        },
        {
            user : {
                name : 'Vicky',
                img: '/user2.png'
            },
            time: '17m ago',
            likes: 400,
            shares: 132,
            content: <h4>The world is so beautiful</h4>
        },
    ]

    return(
        <>
        <div className= {styles.container}>
            <Stories/>
            
            {
                posts.map((post, index)=>(
                    <Post
                        key={index}
                        userImg= {post.user.img}
                        username={post.user.name}
                        time={post.time}
                        image={post.image}
                        likes={post.likes}
                        shares={post.shares}
                        content =  {post.content}
                    />

                ))
            }
        </div>
        </>
    )
}