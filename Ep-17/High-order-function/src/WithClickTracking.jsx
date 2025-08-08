const withClickTracking = (Comp) =>{
    return(prpos) =>{
      const handelClick = () =>{
        console.log("click Tracked",prpos.trackingInfo);
      };

      return(
        <div onClick={handelClick}>
            <Comp {...prpos}/>
        </div>
      );
    };
};

export default withClickTracking;