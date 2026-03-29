class Ball{
    constructor(x,y,r,col,index){
        this.x = x
        this.y = y
        this.r = r
        this.defaultColor = `rgb(${col})`
        this.color = this.defaultColor
        this.index = index
    }
    blink(clr){
        clearTimeout(this.lastTimeout);

        this.color = clr
        return new Promise(res => {
            this.lastTimeout = setTimeout(() => {
                this.color = this.defaultColor;
                res(true);
            }, 500);
        });
    }
}