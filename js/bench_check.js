const body_1 = document.body

let top_header_on_page = document.createElement("div")

top_header_on_page.className = "top_header_on_page"

let top_header_on_page_p_tag = document.createElement("p")

top_header_on_page.appendChild(top_header_on_page_p_tag)

body_1.appendChild(top_header_on_page)

top_header_on_page_p_tag.innerHTML = "<br> Compare your max bench to top athletes across the <span id=td>NBA, NFL, WWE, and UFC</span> <br>"

top_header_on_page_p_tag.innerHTML += "Enter your bench, height, and weight below to find out who you might out-lift.<br><br>"

top_header_on_page_p_tag.innerHTML += "If height: <b> 6'3 </b> ⬇️ <br> <br> <span id=height_instructions> Enter as 63 </span> <br>If height: <b> 5'10 </b> ⬇️ <br> <br><span id=height_instructions> Enter as 510 </span> <br> Quick Note: If 1RM isn't publicly available, a basic rep converter is used to get as close as possible. <br> <br> More Reps = Less accuracy in 1RM <span id=see_here> ⭐️ Read Formula ⭐️ </span>"

let get_methodlogy = $("#see_here")



get_methodlogy[0].addEventListener("click", function(){

    let text = ""

    let div_to_show_calculation = document.createElement("div")

    div_to_show_calculation.className = "div_to_show_calculation"

    let div_to_show_calculation_p_tag = document.createElement("p")

    div_to_show_calculation_p_tag.className = "actual_text"

    let list_of_rep_percentages = [100, 97, 94, 92, 89, 86, 83, 81, 78, 75, 73, 71, 70, 68, 67, 65, 64, 63, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52, 51, 50]

    let each_num = 0

    for (each_rep_percent of list_of_rep_percentages){
        each_num++
        text += `<br> Reps: ${each_num} | Percentage of 1RPM: ${each_rep_percent}% <br>`
    }

    div_to_show_calculation_p_tag.innerHTML = text

    div_to_show_calculation.appendChild(div_to_show_calculation_p_tag)

    body_1.appendChild(div_to_show_calculation)

    let close_box_div = document.createElement("div")

    close_box_div.innerHTML = `<p> CLOSE </p>`

    close_box_div.className = "close_box"

    div_to_show_calculation.appendChild(close_box_div)

    close_box_div.addEventListener("click", function(){
        div_to_show_calculation.remove()
    })
})

let box_for_input = document.createElement("div")

box_for_input.className = "create_box_for_input"

body_1.appendChild(box_for_input)

const list_of_inputs = ["Bench", "Height", "Weight"]

for (i = 0; i < 3; i++){

    let box_for_input_p_tag = document.createElement("p")

    box_for_input_p_tag.id = `${list_of_inputs[i]}_id`

    if (box_for_input_p_tag.id == `Weight_id`){
        box_for_input_p_tag.innerHTML = `Enter ${list_of_inputs[i]} (lbs): <span> <input id=data_${list_of_inputs[i]}> </input> </span> `

        box_for_input.appendChild(box_for_input_p_tag)
    } else {
        box_for_input_p_tag.innerHTML = `Enter ${list_of_inputs[i]}: <span> <input id=data_${list_of_inputs[i]}> </input> </span> `

        box_for_input.appendChild(box_for_input_p_tag)
    }

}

let each_box = $(`.create_box_for_input input`)

for (i of each_box){
    i.type = "number"
    i.addEventListener("change", function(){
        this.style.fontWeight = "bolder"
        this.style.backgroundColor = "red"
        this.style.color = "white"
    })
}

let submit_data_btn = document.createElement("button")

submit_data_btn.innerHTML = `<p> Who do I out-bench?</p>`

box_for_input.appendChild(submit_data_btn)

submit_data_btn.type = "button"

let current_value = {"bench":null, "height": null, "weight":null}

let each_count = 0

submit_data_btn.addEventListener("click", function(){

    track_count = 0

    let bench_value = $("#data_Bench")

    let height_value = $("#data_Height")

    let weight_value = $("#data_Weight")

    let list = [bench_value[0], height_value[0], weight_value[0]]

    let clear_list = function(){
        for (i of list){
        
        i.value = ""

        i.style.backgroundColor = ""

        i.style.fontSize = ""

        i.style.fontWeight = ""

        i.style.color = ""
        }

      
    }

    for (i of list){
        if (i.value == "" || i.id == "data_Weight" && i.value > 400 || i.id == "data_Weight" && i.value < 125){

            let bad_input_div = document.createElement("div")

            bad_input_div.className = "bad_input_div"

            let bad_input_div_p_tag = document.createElement("p")

            bad_input_div_p_tag.textContent = "Please fill out all fields properly ❌ (no blanks)"

            bad_input_div.appendChild(bad_input_div_p_tag)

            body_1.appendChild(bad_input_div)

            setTimeout(function(){
                bad_input_div.remove()
            }, 1000)

            clear_list()

            break
        } 
        
        else {

            track_count++

            if (track_count == 3){
                let get_keys = Object.keys(current_value)

                for (each_key of get_keys){
                    current_value[each_key] = list[each_count].value
                    each_count++
                }
            
                get_user_data(current_value)
            } else {

            }
        }
    }
    

})


function height_to_inches_conv(enter_height){

    let grab_height = enter_height.toString()

    let data = {"each_number": []}

    for (i of grab_height){
        data["each_number"].push(i)
    }

    let list = data["each_number"] 

    if (list.length == 3){

    let total_inches = 0

    let track_count = 0

    let last_two_numbers = ""

    for (i of list){

        if (track_count == 0){
            total_inches += (i * 12)
            track_count ++
        } else {
            last_two_numbers += i
        }
    }

    total_inches += parseInt(last_two_numbers)

    let data_1 = {"height_w_inches_data": {"actual_height":`${list[0]}'${last_two_numbers}`, "height_inches":total_inches}}

    return data_1["height_w_inches_data"]
    
    } else if (list.length == 2){
    
    let total_inches = 0

    let track_count = 0

    for (i of list){

        let int_num = (parseInt(i))

        if (track_count == 0){
            total_inches += (int_num * 12)
            track_count++
        } else {
            total_inches += int_num
        }
    }
            
    let data_1 = {"height_w_inches_data": {"actual_height":`${list[0]}'${list[1]}`, "height_inches":total_inches}}

    return data_1["height_w_inches_data"]
    
    }

}

let get_user_data = function(get_user_data){

    let get_user_data_sheet = {}

    let obj = get_user_data

    let query_height = obj["height"]

    let get_user_height = height_to_inches_conv(query_height)

    get_user_data_sheet["user_height"] = {"height_in_inches":get_user_height["height_inches"], "regular_height":get_user_height["actual_height"]}

    let get_bench = obj["bench"]

    get_user_data_sheet["user_bench"] = get_bench

    let get_weight = obj["weight"]

    get_user_data_sheet["user_weight"] = get_weight

    return create_user_section(get_user_data_sheet)
}

let updated_count = 0

let create_user_section = function(get_obj){

    let keys = Object.keys(get_obj)

    let show_user_data = document.createElement("div")

    show_user_data.className = "create_box_for_user_with_data"

    let a_map = new Map()

    for (each_key of keys){
        updated_count++
        a_map.set(`data_${updated_count}`, each_key.substring(5))
    }

    let list_of_keys = []


    a_map.forEach((value) =>{
        list_of_keys.push(value)
    })


    let new_list = [null, null, null]
    
    for (i of list_of_keys){
        if (i == "bench"){
            new_list.splice(0, 1, i);
        } else if (i == "height"){
             new_list.splice(1, 1, i);
        } else{
            new_list.splice(2, 1, i);
        }
    }

    let capitalize_first_letter = function(pass_word){
    for (i of pass_word){
        if (i == pass_word[0]){
            let uppercase_first_letter = i.toUpperCase()
            let rest_of_word = pass_word.substring(1, pass_word.length)
            return (`${uppercase_first_letter}${rest_of_word}`)
        }
    }
}

    async function render_actual_box(){
        let box_to_show_stats = document.createElement("div")

        box_to_show_stats.className = "create_box_for_user_with_data"

        body_1.appendChild(box_to_show_stats)

        return box_to_show_stats
    }


    async function display_actual_user_data(){

        let row_divs_box = document.createElement("div")

        row_divs_box.className = "row_div"

        let get_actual_box = $(".user_msg_div")

        get_actual_box[0].appendChild(row_divs_box)

        for (let i = 0; i < keys.length; i++){

            let each_stat_box = document.createElement("div")

            each_stat_box.className = "div_with_stats"

            let each_stat_box_p_tag = document.createElement("p")

            if (new_list[i] == "height"){

                each_stat_box_p_tag.innerHTML += `${capitalize_first_letter(new_list[i])}: <br> <br> ${get_obj[`user_${new_list[i]}`]["regular_height"]}`

                each_stat_box.appendChild(each_stat_box_p_tag)

                row_divs_box.appendChild(each_stat_box)
            } 
            
            else if (new_list[i] == "weight"){

                each_stat_box_p_tag.innerHTML += `${capitalize_first_letter(new_list[i])}: <br> <br> ${get_obj[`user_${new_list[i]}`]} lbs`

                each_stat_box.appendChild(each_stat_box_p_tag)

                row_divs_box.appendChild(each_stat_box)
            }
            
            else {
                each_stat_box_p_tag.innerHTML += `${capitalize_first_letter(new_list[i])}: <br> <br> ${get_obj[`user_${new_list[i]}`]}`

                each_stat_box.appendChild(each_stat_box_p_tag)

                row_divs_box.appendChild(each_stat_box)
            }

        }
    }


    async function get_full_list_below_msg(grab_box){
        let user_msg = document.createElement("div")

        user_msg.className = "user_msg_div"

        let user_msg_p_tag = document.createElement("p")

        user_msg_p_tag.className = "user_msg"

        user_msg.appendChild(user_msg_p_tag)

        user_msg_p_tag.innerHTML = "Your Sats"

        grab_box.appendChild(user_msg)
    } 


    async function user_message_at_top(grab_box){

        let quick_user_msg_for_stats = document.createElement("p")

        quick_user_msg_for_stats.className = "stat_display_msg"

        quick_user_msg_for_stats.innerHTML = "Find out who you out-lift below 👇"

        let get_actual_box = $(".user_msg_div")

        grab_box.insertBefore(quick_user_msg_for_stats, get_actual_box[0])
    } 


    render_actual_box().then((value) =>{
        return value
    })

    .then((get_box) => {
        get_full_list_below_msg(get_box)
        display_actual_user_data()
        user_message_at_top(get_box)
    })

    .then(() =>{

        const get_json_file = new Request("/python_folder/new_file_for_data.json")

        fetch(get_json_file)
            .then((value) =>{
                return value.json()
            })

            .then((p_json) =>{
                return check_each_key(p_json, get_obj)
            })
    })

}

function check_each_key(person_json, get_user_obj){

    let get_a_specific_data_point = function(enter_index, enter_dp){

        let get_obj = person_json[enter_index - 1][`p_${enter_index}`]

        return get_obj[enter_dp]
    }


    get_user_data = function(data){
        return get_user_obj[`user_${data}`]
    }

    out_bench_list_of_ath_celeb = []


    let get_user_bench = get_user_data("bench")


    for (let counter = 1; counter < person_json.length + 1; counter++){

        let get_name = get_a_specific_data_point(counter, "name") 

        let get_job = get_a_specific_data_point(counter, "job") 

        let get_img_data = get_a_specific_data_point(counter, "img_data") 

        let get_height = get_a_specific_data_point(counter, "height") 

        let get_weight = get_a_specific_data_point(counter, "weight") 

        let get_bench = get_a_specific_data_point(counter, "bench") 

        let get_bench_press_source = get_a_specific_data_point(counter, "bench_press_source") 


        if (get_user_bench > get_bench){
            const bench_difference = (get_user_bench - get_bench)
            out_bench_list_of_ath_celeb.push({"p_name":get_name, "p_job":get_job, "p_img_data":get_img_data, "p_height":get_height, "p_weight":get_weight, "p_bench":get_bench, "p_bench_press_source":get_bench_press_source, "bench_diff": bench_difference})
        } else {
            //
        }

    }

query_database(out_bench_list_of_ath_celeb)

}

function query_database(list){

    check_sport_count_map = new Map()


    if (list.length == 0){
        let p_tag = $(".stat_display_msg")
        
        p_tag[0].innerHTML = "You don't bench more than anyone within our databse <br> <br> Come back later 😢"

        setTimeout(function(){
            location.reload()
        }, 2000)
        
    } else {

        for (i of list){
            if (i["p_job"] == "nba" || i["p_job"] == "nfl" || i["p_job"] == "wwe" || i["p_job"] == "ufc"){

                if (check_sport_count_map.has(i["p_job"])){
                    check_sport_count_map.set(i["p_job"], check_sport_count_map.get(i["p_job"]) + 1)
                } else {
                    check_sport_count_map.set(i["p_job"], 1)
                }
                
            } else {

            }
        }

        let set_counter = 0

        for ([key, val] of check_sport_count_map){
            set_counter += val
        }

        setTimeout(function(){
            let top_div = document.createElement("div")

            top_div.className = "enter_new_bench"

            body_1.appendChild(top_div)

            let top_div_p = document.createElement("p")

            top_div_p.innerHTML = `Total athletes you out-bench: ${set_counter} <br>`

            top_div.appendChild(top_div_p)

            let each_btn_text = ["Enter a different bench", "Share site with friend"]

            for (let each_counter = 0; each_counter < 2; each_counter++){
                let each_btn = document.createElement("button")
                each_btn.id = `btn_${each_counter}`
                each_btn.className = "user_tap"
                let each_btn_p_tag = document.createElement("p")
                each_btn_p_tag.textContent = each_btn_text[each_counter]
                each_btn.appendChild(each_btn_p_tag)
                top_div.appendChild(each_btn)
            }

            let get_btn_1 = $("#btn_0")

            get_btn_1[0].addEventListener("click", function(){
                location.reload()
            })

            let get_btn_2 = $("#btn_1")

            get_btn_2[0].addEventListener("click", function(e){
                let text = window.location.href

                navigator.clipboard.writeText(text);

                get_btn_2[0].style.backgroundColor = "red"

                let get_btn_2_p_tag = $("#btn_1 p")

                get_btn_2_p_tag[0].textContent = "Copied & ready to share"

                get_btn_2_p_tag[0].style.color = "white"

            })

        }, 500)

    }



    if (check_sport_count_map.get("nba") >= 1){
        
        let main_box_to_hold_cards = document.createElement("div")

        main_box_to_hold_cards.className = "main_box_to_hold_cards"

        let main_box_to_hold_cards_p_sport_type = document.createElement("p")

        main_box_to_hold_cards_p_sport_type.className = "sport_type"

        main_box_to_hold_cards_p_sport_type.innerHTML = `NBA | # of Players: ${check_sport_count_map.get("nba")}`

        main_box_to_hold_cards.appendChild(main_box_to_hold_cards_p_sport_type)

        body_1.appendChild(main_box_to_hold_cards)

        let grid_to_hold_all_celeb_players = document.createElement("div")

        grid_to_hold_all_celeb_players.className = "grid_to_hold_celeb_players"

        main_box_to_hold_cards.appendChild(grid_to_hold_all_celeb_players)

        for (i of list){

            if(i["p_job"] == "nba"){

                let create_each_card_for_grid = document.createElement("div")

                create_each_card_for_grid.className = "each_celeb_or_player"


                function run_image_data(pass_h_e_b){

                    let actual_image = i["p_img_data"]

                    let image_1 = document.createElement("img")

                    image_1.className = "p_image"

                    image_1.src = actual_image

                    pass_h_e_b.appendChild(image_1)

                    return pass_h_e_b
                }


                function run_name_data(pass_h_e_b){
                    let name = i["p_name"]

                    let write_name = document.createElement("p")

                    write_name.innerHTML = `<span id=color_header> Athlete:</span> <br> ${name}`

                    pass_h_e_b.appendChild(write_name)

                    return pass_h_e_b
                }


                function run_bench_data(pass_h_e_b){

                    let celeb_ath_bench = i["p_bench"]

                    let bench_difference = i["bench_diff"]

                    let write_bench_data = document.createElement("p")

                    write_bench_data.className = "show_bench_diff"

                    write_bench_data.innerHTML = `<span id=color_header> Bench:</span> <br> ${celeb_ath_bench} lbs <br> <br> <span id=bench_diff> You bench (+${bench_difference} lbs) </span>` 

                    pass_h_e_b.appendChild(write_bench_data)

                    return pass_h_e_b
                }


                function run_weight_data(pass_h_e_b){

                    let celeb_ath_weight = i["p_weight"]

                    let write_weight = document.createElement("p")

                    write_weight.innerHTML = `<span id=color_header> Weight:</span> <br> ${celeb_ath_weight}`

                    pass_h_e_b.appendChild(write_weight)

                    return pass_h_e_b
                
                }


                function run_height_data(pass_h_e_b){

                    let celeb_ath_height = i["p_height"]["actual_height"]

                    let show_height = document.createElement("p")
            
                    show_height.innerHTML = `<span id=color_header> Height:</span> <br> ${celeb_ath_height}`
                
                    pass_h_e_b.appendChild(show_height)

                    return pass_h_e_b
                
                }


                function run_bench_verification(pass_h_e_b){

                    let get_bench_text = i["p_bench_press_source"]

                    let get_bench_p_tag = document.createElement("p")

                    get_bench_p_tag.innerHTML = `<span id=color_header> Bench Verification:</span> <br> ${get_bench_text}`
                
                    pass_h_e_b.appendChild(get_bench_p_tag)

                    return pass_h_e_b
                
                }


                let list_of_functions = [run_image_data, run_name_data, run_bench_data, run_weight_data, run_height_data, run_bench_verification]


                for (let num = 0; num < list_of_functions.length; num++){

                    let hold_each_box = document.createElement("div")

                    hold_each_box.className = "sep_box_for_all"

                    let each_function = list_of_functions[num]

                    create_each_card_for_grid.appendChild(each_function(hold_each_box))

                }

                grid_to_hold_all_celeb_players.appendChild(create_each_card_for_grid)

            } else {


            }

        } 

    } 
    
    
    if (check_sport_count_map.get("nfl") >= 1){
        
        let main_box_to_hold_cards = document.createElement("div")

        main_box_to_hold_cards.className = "main_box_to_hold_cards"

        let main_box_to_hold_cards_p_sport_type = document.createElement("p")

        main_box_to_hold_cards_p_sport_type.className = "sport_type"

        main_box_to_hold_cards_p_sport_type.innerHTML = `NFL | # of Players: ${check_sport_count_map.get("nfl")}`

        main_box_to_hold_cards.appendChild(main_box_to_hold_cards_p_sport_type)

        body_1.appendChild(main_box_to_hold_cards)

        let grid_to_hold_all_celeb_players = document.createElement("div")

        grid_to_hold_all_celeb_players.className = "grid_to_hold_celeb_players"

        main_box_to_hold_cards.appendChild(grid_to_hold_all_celeb_players)

        for (i of list){

            if(i["p_job"] == "nfl"){

                let create_each_card_for_grid = document.createElement("div")

                create_each_card_for_grid.className = "each_celeb_or_player"


                function run_image_data(pass_h_e_b){

                    let actual_image = i["p_img_data"]

                    let image_1 = document.createElement("img")

                    image_1.className = "p_image"

                    image_1.src = actual_image

                    pass_h_e_b.appendChild(image_1)

                    return pass_h_e_b
                }


                function run_name_data(pass_h_e_b){
                    let name = i["p_name"]

                    let write_name = document.createElement("p")

                    write_name.innerHTML = `<span id=color_header> Athlete:</span> <br> ${name}`

                    pass_h_e_b.appendChild(write_name)

                    return pass_h_e_b
                }


                function run_bench_data(pass_h_e_b){

                    let celeb_ath_bench = i["p_bench"]

                    let bench_difference = i["bench_diff"]

                    let write_bench_data = document.createElement("p")

                    write_bench_data.className = "show_bench_diff"

                    write_bench_data.innerHTML = `<span id=color_header> Bench:</span> <br> ${celeb_ath_bench} lbs <br> <br> <span id=bench_diff> You bench (+${bench_difference} lbs) </span>`

                    pass_h_e_b.appendChild(write_bench_data)

                    return pass_h_e_b
                }


                function run_weight_data(pass_h_e_b){

                    let celeb_ath_weight = i["p_weight"]

                    let write_weight = document.createElement("p")

                    write_weight.innerHTML = `<span id=color_header> Weight:</span> <br> ${celeb_ath_weight}`

                    pass_h_e_b.appendChild(write_weight)

                    return pass_h_e_b
                
                }


                function run_height_data(pass_h_e_b){

                    let celeb_ath_height = i["p_height"]["actual_height"]

                    let show_height = document.createElement("p")
            
                    show_height.innerHTML = `<span id=color_header> Height:</span> <br> ${celeb_ath_height}`
                
                    pass_h_e_b.appendChild(show_height)

                    return pass_h_e_b
                
                }


                function run_bench_verification(pass_h_e_b){

                    let get_bench_text = i["p_bench_press_source"]

                    let get_bench_p_tag = document.createElement("p")

                    get_bench_p_tag.innerHTML = `<span id=color_header> Bench Verification:</span> <br> ${get_bench_text}`
                
                    pass_h_e_b.appendChild(get_bench_p_tag)

                    return pass_h_e_b
                
                }


                let list_of_functions = [run_image_data, run_name_data, run_bench_data, run_weight_data, run_height_data, run_bench_verification]


                for (let num = 0; num < list_of_functions.length; num++){

                    let hold_each_box = document.createElement("div")

                    hold_each_box.className = "sep_box_for_all"

                    let each_function = list_of_functions[num]

                    create_each_card_for_grid.appendChild(each_function(hold_each_box))

                }

                grid_to_hold_all_celeb_players.appendChild(create_each_card_for_grid)

            } else {

            }

        } 
    } 


    if (check_sport_count_map.get("ufc") >= 1){
        
        let main_box_to_hold_cards = document.createElement("div")

        main_box_to_hold_cards.className = "main_box_to_hold_cards"

        let main_box_to_hold_cards_p_sport_type = document.createElement("p")

        main_box_to_hold_cards_p_sport_type.className = "sport_type"

        main_box_to_hold_cards_p_sport_type.innerHTML = `UFC | # of Players: ${check_sport_count_map.get("ufc")}`

        main_box_to_hold_cards.appendChild(main_box_to_hold_cards_p_sport_type)

        body_1.appendChild(main_box_to_hold_cards)

        let grid_to_hold_all_celeb_players = document.createElement("div")

        grid_to_hold_all_celeb_players.className = "grid_to_hold_celeb_players"

        main_box_to_hold_cards.appendChild(grid_to_hold_all_celeb_players)

        for (i of list){

            if(i["p_job"] == "ufc"){

                let create_each_card_for_grid = document.createElement("div")

                create_each_card_for_grid.className = "each_celeb_or_player"


                function run_image_data(pass_h_e_b){

                    let actual_image = i["p_img_data"]

                    let image_1 = document.createElement("img")

                    image_1.className = "p_image"

                    image_1.src = actual_image

                    pass_h_e_b.appendChild(image_1)

                    return pass_h_e_b
                }


                function run_name_data(pass_h_e_b){
                    let name = i["p_name"]

                    let write_name = document.createElement("p")

                    write_name.innerHTML = `<span id=color_header> Athlete:</span> <br> ${name}`

                    pass_h_e_b.appendChild(write_name)

                    return pass_h_e_b
                }


                function run_bench_data(pass_h_e_b){

                    let celeb_ath_bench = i["p_bench"]

                    let bench_difference = i["bench_diff"]

                    let write_bench_data = document.createElement("p")

                    write_bench_data.className = "show_bench_diff"

                    write_bench_data.innerHTML = `<span id=color_header> Bench:</span> <br> ${celeb_ath_bench} lbs <br> <br> <span id=bench_diff> You bench (+${bench_difference} lbs) </span>`

                    pass_h_e_b.appendChild(write_bench_data)

                    return pass_h_e_b
                }


                function run_weight_data(pass_h_e_b){

                    let celeb_ath_weight = i["p_weight"]

                    let write_weight = document.createElement("p")

                    write_weight.innerHTML = `<span id=color_header> Weight:</span> <br> ${celeb_ath_weight}`

                    pass_h_e_b.appendChild(write_weight)

                    return pass_h_e_b
                
                }


                function run_height_data(pass_h_e_b){

                    let celeb_ath_height = i["p_height"]["actual_height"]

                    let show_height = document.createElement("p")
            
                    show_height.innerHTML = `<span id=color_header> Height:</span> <br> ${celeb_ath_height}`
                
                    pass_h_e_b.appendChild(show_height)

                    return pass_h_e_b
                
                }


                function run_bench_verification(pass_h_e_b){

                    let get_bench_text = i["p_bench_press_source"]

                    let get_bench_p_tag = document.createElement("p")

                    get_bench_p_tag.innerHTML = `<span id=color_header> Bench Verification:</span> <br> ${get_bench_text}`
                
                    pass_h_e_b.appendChild(get_bench_p_tag)

                    return pass_h_e_b
                
                }


                let list_of_functions = [run_image_data, run_name_data, run_bench_data, run_weight_data, run_height_data, run_bench_verification]


                for (let num = 0; num < list_of_functions.length; num++){

                    let hold_each_box = document.createElement("div")

                    hold_each_box.className = "sep_box_for_all"

                    let each_function = list_of_functions[num]

                    create_each_card_for_grid.appendChild(each_function(hold_each_box))

                }

                grid_to_hold_all_celeb_players.appendChild(create_each_card_for_grid)

            } else {

            }

        } 
    } 


    if (check_sport_count_map.get("wwe") >= 1){
        
        let main_box_to_hold_cards = document.createElement("div")

        main_box_to_hold_cards.className = "main_box_to_hold_cards"

        let main_box_to_hold_cards_p_sport_type = document.createElement("p")

        main_box_to_hold_cards_p_sport_type.className = "sport_type"

        main_box_to_hold_cards_p_sport_type.innerHTML = `WWE | # of Players: ${check_sport_count_map.get("wwe")}`

        main_box_to_hold_cards.appendChild(main_box_to_hold_cards_p_sport_type)

        body_1.appendChild(main_box_to_hold_cards)

        let grid_to_hold_all_celeb_players = document.createElement("div")

        grid_to_hold_all_celeb_players.className = "grid_to_hold_celeb_players"

        main_box_to_hold_cards.appendChild(grid_to_hold_all_celeb_players)

        for (i of list){

            if(i["p_job"] == "wwe"){

                let create_each_card_for_grid = document.createElement("div")

                create_each_card_for_grid.className = "each_celeb_or_player"


                function run_image_data(pass_h_e_b){

                    let actual_image = i["p_img_data"]

                    let image_1 = document.createElement("img")

                    image_1.className = "p_image"

                    image_1.src = actual_image

                    pass_h_e_b.appendChild(image_1)

                    return pass_h_e_b
                }


                function run_name_data(pass_h_e_b){
                    let name = i["p_name"]

                    let write_name = document.createElement("p")

                    write_name.innerHTML = `<span id=color_header> Athlete:</span> <br> ${name}`

                    pass_h_e_b.appendChild(write_name)

                    return pass_h_e_b
                }


                function run_bench_data(pass_h_e_b){

                    let celeb_ath_bench = i["p_bench"]

                    let bench_difference = i["bench_diff"]

                    let write_bench_data = document.createElement("p")

                    write_bench_data.className = "show_bench_diff"

                    write_bench_data.innerHTML = `<span id=color_header> Bench:</span> <br> ${celeb_ath_bench} lbs <br> <br> <span id=bench_diff> You bench (+${bench_difference} lbs) </span>`

                    pass_h_e_b.appendChild(write_bench_data)

                    return pass_h_e_b
                }


                function run_weight_data(pass_h_e_b){

                    let celeb_ath_weight = i["p_weight"]

                    let write_weight = document.createElement("p")

                    write_weight.innerHTML = `<span id=color_header> Weight:</span> <br> ${celeb_ath_weight}`

                    pass_h_e_b.appendChild(write_weight)

                    return pass_h_e_b
                
                }


                function run_height_data(pass_h_e_b){

                    let celeb_ath_height = i["p_height"]["actual_height"]

                    let show_height = document.createElement("p")
            
                    show_height.innerHTML = `<span id=color_header> Height:</span> <br> ${celeb_ath_height}`
                
                    pass_h_e_b.appendChild(show_height)

                    return pass_h_e_b
                
                }


                function run_bench_verification(pass_h_e_b){

                    let get_bench_text = i["p_bench_press_source"]

                    let get_bench_p_tag = document.createElement("p")

                    get_bench_p_tag.innerHTML = `<span id=color_header> Bench Verification:</span> <br> ${get_bench_text}`
                
                    pass_h_e_b.appendChild(get_bench_p_tag)

                    return pass_h_e_b
                
                }


                let list_of_functions = [run_image_data, run_name_data, run_bench_data, run_weight_data, run_height_data, run_bench_verification]


                for (let num = 0; num < list_of_functions.length; num++){

                    let hold_each_box = document.createElement("div")

                    hold_each_box.className = "sep_box_for_all"

                    let each_function = list_of_functions[num]

                    create_each_card_for_grid.appendChild(each_function(hold_each_box))

                }

                grid_to_hold_all_celeb_players.appendChild(create_each_card_for_grid)

            } else {

            }

        } 
    } 
}


