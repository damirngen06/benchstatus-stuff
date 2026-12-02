import csv

import json

import random

def height_to_inches_conv(enter_height):

    convert_height_to_text = str(enter_height)

    data = {"each_number": []}

    for i in convert_height_to_text:
        data["each_number"].append(i)
    
    list = data["each_number"]

    if (len(list) == 2):

        total_inches = 0

        track_count = 0

        for i in list:
            int_num = int(i)
            if track_count == 0:
                total_inches += (int_num * 12)
                track_count +=1
            else:
                total_inches += int_num
                
        data_1 = {"Height_W_Inches_Data": {"height_in_inches":total_inches,"actual_height":f"{list[0]}'{list[1]}"}}

        return data_1["Height_W_Inches_Data"]
    
    else:

        total_inches = 0

        track_count = 0

        first_two_numbers = ""

        for i in list:
            if (track_count == 0):
                total_inches += (int(i) * 12)
                track_count += 1
            else:
                first_two_numbers += i

        total_inches += int(first_two_numbers)

        data_1 = {"Height_W_Inches_Data": {"height_in_inches":total_inches,"actual_height":f"{list[0]}'{first_two_numbers}"}}
        
        return data_1["Height_W_Inches_Data"]


def bench_converter(enter_bench_press, num_of_reps):

        if num_of_reps == 1:

            get_bench = enter_bench_press * 1

            dict_for_bench = {"converted_press":round(get_bench)}

            return dict_for_bench["converted_press"]
        

        elif num_of_reps == 2:

            get_bench = enter_bench_press / (97 / 100)

            dict_for_bench = {"converted_press":round(get_bench)}

            return dict_for_bench["converted_press"]
        
        
        elif num_of_reps == 3:

            get_bench = enter_bench_press / (94/ 100)
            
            dict_for_bench = {"converted_press":round(get_bench)}
            
            return dict_for_bench["converted_press"]

        elif num_of_reps == 4:
        
            get_bench = enter_bench_press / (92/ 100)

            dict_for_bench = {"converted_press":round(get_bench)}

            return dict_for_bench["converted_press"]


        elif num_of_reps == 5:
                
            get_bench = enter_bench_press / (89/ 100)
        
            dict_for_bench = {"converted_press":round(get_bench)}
        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 6:
                        
            get_bench = enter_bench_press / (86/ 100)
                
            dict_for_bench = {"converted_press":round(get_bench)}
                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 7:
                                
            get_bench = enter_bench_press / (83/ 100)
                        
            dict_for_bench = {"converted_press":round(get_bench)}
                        
            return dict_for_bench["converted_press"]
        
        elif num_of_reps == 8:
                                        
            get_bench = enter_bench_press / (81/ 100)
                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 9:
                                                
            get_bench = enter_bench_press / (78/ 100)
                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 10:
                                                        
            get_bench = enter_bench_press / (75/ 100)

            dict_for_bench = {"converted_press":round(get_bench)}

            return dict_for_bench["converted_press"]

        elif num_of_reps == 11:
                                                                
            get_bench = enter_bench_press / (73/ 100)
        
            dict_for_bench = {"converted_press":round(get_bench)}
        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 12:
                                                                        
            get_bench = enter_bench_press / (71/ 100)
                
            dict_for_bench = {"converted_press":round(get_bench)}
                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 13:
                                                                                
            get_bench = enter_bench_press / (70/ 100)
                        
            dict_for_bench = {"converted_press":round(get_bench)}
                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 14:
                                                                                        
            get_bench = enter_bench_press / (68/ 100)
                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 15:
                                                                                                
            get_bench = enter_bench_press / (67/ 100)
                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 16:
                                                                                                        
            get_bench = enter_bench_press / (65/ 100)
                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 17:
                                                                                                                
            get_bench = enter_bench_press / (64/ 100)
                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 18:
                                                                                                                        
            get_bench = enter_bench_press / (63/ 100)
                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                
            return dict_for_bench["converted_press"]
        
        elif num_of_reps == 19:
                                                                                                                                
            get_bench = enter_bench_press / (61/ 100)
                                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                        
            return dict_for_bench["converted_press"]
        
        elif num_of_reps == 20:
                                                                                                                                        
            get_bench = enter_bench_press / (60/ 100)
                                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 21:
                                                                                                                                                
            get_bench = enter_bench_press / (59/ 100)
                                                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 22:
                                                                                                                                                        
            get_bench = enter_bench_press / (58/ 100)
                                                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 23:
                                                                                                                                                                
            get_bench = enter_bench_press / (57/ 100)
                                                                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 24:
                                                                                                                                                                        
            get_bench = enter_bench_press / (56/ 100)
                                                                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 25:
                                                                                                                                                                                
            get_bench = enter_bench_press / (55/ 100)
                                                                                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 26:
                                                                                                                                                                                        
            get_bench = enter_bench_press / (54/ 100)
                                                                                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 27:
                                                                                                                                                                                                
            get_bench = enter_bench_press / (53/ 100)
                                                                                                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 28:
                                                                                                                                                                                                        
            get_bench = enter_bench_press / (52/ 100)
                                                                                                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                                                
            return dict_for_bench["converted_press"]

        elif num_of_reps == 29:
                                                                                                                                                                                                                
            get_bench = enter_bench_press / (51/ 100)
                                                                                                                                                        
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                                                        
            return dict_for_bench["converted_press"]

        elif num_of_reps == 30:
                                                                                                                                                                                                                        
            get_bench = enter_bench_press / (50/ 100)
                                                                                                                                                                
            dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                                                                
            return dict_for_bench["converted_press"]

        else:
             get_bench = enter_bench_press / (45/ 100)
                                                                                                                                                                            
             dict_for_bench = {"converted_press":round(get_bench)}
                                                                                                                                                                            
             return dict_for_bench["converted_press"]




person_data = ["name", "job", "img_data", "height", "weight", "bench", "if_bench_conversion", "number_of_reps", "bench_press_source"]

def create_set_of_data():

    with open("csv_file/get_new_data.csv") as file: 
        get_data = csv.reader(file)

        count = 0

        full_set_of_data = {}

        for each_row in get_data:
            if (count == 0):
                pass
            else:  
                list_of_row_data = []
                each_person_id = count
                each_person_dict = {f"Person_{each_person_id}": {}}
                get_empty_dict = each_person_dict[f"Person_{each_person_id}"]

                for data in each_row:
                    list_of_row_data.append(data)

                for x in range(len(person_data)):
                    if (person_data[x] == "bench"):
                        get_empty_dict.update({person_data[x]:int(list_of_row_data[x])})
                    else:
                        get_empty_dict.update({person_data[x]:(list_of_row_data[x])})
                        
                full_set_of_data.update(each_person_dict)
                
            count +=1

    return full_set_of_data

get_database = create_set_of_data()



def get_specific_key(pass_key):
    get_specific_data = {"grab_data":[]}
    for each_key in get_database.keys():
        get_d = get_database[each_key].get(pass_key)
        current_list = get_specific_data["grab_data"]
        current_list.append({each_key:get_d})
    return get_specific_data["grab_data"]


def change_height():
    get_list = get_specific_key("height")
    for each_dict in get_list:
        for each_key in each_dict.keys():
            each_height = each_dict.get(each_key)
            get_dict_of_conversion = height_to_inches_conv(each_height)
            get_key = get_database.get(each_key)
            get_key["height"] = get_dict_of_conversion


change_height()

def check_bench_conversion():
    get_list = get_specific_key("if_bench_conversion")

    for each_dict in get_list:
        for each_key in each_dict.keys():
            if (each_dict.get(each_key) == "Yes"):
                get_actual_bench = get_database[each_key].get("bench") 
                get_number_of_reps = get_database[each_key].get("number_of_reps")
                convert_bench_with_reps = bench_converter(get_actual_bench, int(get_number_of_reps))
                get_actual_person = get_database.get(each_key)
                get_actual_person["bench"] = convert_bench_with_reps
            else:
                pass

check_bench_conversion()


list_of_items_to_delete = ["if_bench_conversion", "number_of_reps"]

for each_key in get_database.keys():
    get_database[each_key].pop(list_of_items_to_delete[0])

for each_key in get_database.keys():
    get_database[each_key].pop(list_of_items_to_delete[1])


list_for_json = []

count = 0

for each_key in get_database.keys():
    count +=1
    create_new_dictionary = {}
    create_new_dictionary[f"p_{count}"] = get_database[each_key]
    list_for_json.append(create_new_dictionary)


with open("python_folder/new_file_for_data.json", "w") as file:
    create_json_file = json.dumps(list_for_json, indent=4)
    file.write(create_json_file)