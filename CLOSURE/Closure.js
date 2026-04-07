

    function Outer(){
        let a = 0;

        function Inner(){
            a++;
            console.log(a);
        }

        return Inner;
    }

    let res = Outer();
    res();
    res();
    res();